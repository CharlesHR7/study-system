import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubLobbyActivity, getHubUser } from '@/lib/hub/server';
import { getForumLobbyActivity } from '@/lib/forum/server';
import { formatEditorialDate, getHistoryLobbyActivity, getLatestNews } from '@/lib/editorial';
import { getUserSpaces, type UserSpace } from '@/lib/spacesServer';
import { FAMILIES } from '@/lib/families';
import { ContentLine, SpaceCard, SubjectName, fmtDate } from '@/components/student-home/SpaceBits';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

/**
 * STUDENT HOME (Etapa 2 do redesign, 16/dez/2026 — aprovação do dono
 * "Manda ver"/"Aprovado"; mocks auditoria/mock-limpeza-2026-12-16
 * home.html / home-1-compra.html / home-0-compras.html /
 * home-regresso.html; veredicto §2, §8, §10). Substitui o Lobby
 * (ChooserDoors) nesta rota: /app deixa de ser "escolhe um mundo" e
 * passa a ser "continua a tua aprendizagem". As homes das famílias
 * ficam INTOCADAS; a paridade de destinos do Lobby antigo é mantida
 * pela sidebar + blocos desta página (guarda:
 * scripts/test-site-reorg-phase2.mjs, contrato actualizado na Etapa 2).
 *
 * Quatro estados, o MESMO conjunto de componentes — só mudam as
 * prioridades (lib/spaces.ts deriveHomeState):
 *   A sem espaços activos · B um espaço · C ≥2 com actividade recente
 *   · D regresso após 30 dias sem actividade (retoma da última posição
 *   registada, nunca uma próxima actividade presumida).
 * Os contadores crus registered/online SAÍRAM desta página: o bloco
 * "Around the Hangar" mostra itens reais recentes como PORTAS.
 */

function Achievements({ focus }: { focus: UserSpace }) {
  if (!focus.latestExam && !focus.subject) return null;
  return (
    <section aria-label="Achievements" className="space-y-3">
      <div className="eyebrow">
        <T k="stAchT" />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Cartão 1 — desempenho em exames (só testes qualificantes de deck inteiro). */}
        {focus.latestExam ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <T k="stLatestExamT" />
            </div>
            <div className="mt-2 font-display text-2xl font-extrabold text-[#0d213f]">
              {focus.latestExam.subjectNameKey ? <T k={focus.latestExam.subjectNameKey} /> : focus.def.name} — {focus.latestExam.pct}%
            </div>
            <p className="mt-1 text-sm text-[#64748b]">
              {focus.latestExam.passMark !== null && (
                <T k="stFullDeck" vars={{ mark: String(focus.latestExam.passMark) }} />
              )}{' '}
              · {fmtDate(focus.latestExam.at)}
            </p>
          </div>
        ) : (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <T k="stLatestExamT" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
              <T k="stNoResults" />
            </p>
          </div>
        )}
        {/* Cartão 2 — progresso de conteúdo (seen/mastered), medida separada. */}
        {focus.subject && (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <T k="stContentTPre" /> <SubjectName space={focus} />
            </div>
            <div className="mt-2">
              <ContentLine space={focus} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default async function AppHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [model, headlines, hubActivity, forumActivity, historyActivity] = await Promise.all([
    getUserSpaces({ id: user.id, email: user.email }),
    getLatestNews(1),
    getHubLobbyActivity(user.id),
    getForumLobbyActivity(user.id),
    getHistoryLobbyActivity(),
  ]);
  const { homeState, focus, active } = model;
  const ownedFamilies = new Set(active.map((s) => s.def.family));
  const exploreFamilies = FAMILIES.filter((f) => f.homeRoute && !ownedFamilies.has(f.id));

  return (
    <div className="py-2">
      <div className="space-y-8">
        {/* Cabeçalho — boas-vindas; no estado A, "sem espaço ainda". */}
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
            <Image src="/mascot.webp" alt="Hangar 101" width={64} height={64} priority />
          </div>
          <div className="space-y-0.5">
            <div className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">
              {homeState === 'A' ? <T k="stWelcome" /> : <T k="stWelcomeBack" />}
              {user.username ? `, ${user.username}` : ''}
            </div>
            <div className="text-sm text-[#64748b]">
              {homeState === 'A' ? <T k="stIntroA" /> : <T k="mhSub" />}
            </div>
            <div className="pt-1">
              <Button asChild size="sm" className="btn-amber h-10">
                <Link href={ROUTES.instructions}>
                  <T k="chNewHere" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* ── Cartão primário — um por estado, acção evidente ── */}
        {homeState === 'A' && (
          <section className="space-y-4">
            <div className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
              <div className="font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
                <T k="stSampleT" />
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                <T k="stSampleD" />
              </p>
              <Link
                href={ROUTES.sampleQuiz}
                className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
              >
                <T k="stTakeSample" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="font-display text-base font-extrabold text-[#0d213f]">
                  <T k="stFreeT" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  <T k="stFreeLimits" />
                </p>
              </div>
              <Link href={ROUTES.handbook} className="card-link-focus block transition hover:-translate-y-0.5">
                <div className="h-full rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <div className="font-display text-base font-extrabold text-[#0d213f]">
                    <T k="stHandbooksT" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                    <T k="stHandbooksD" />
                  </p>
                </div>
              </Link>
              <Link href={ROUTES.compassSheets} className="card-link-focus block transition hover:-translate-y-0.5">
                <div className="h-full rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <div className="font-display text-base font-extrabold text-[#0d213f]">
                    <T k="stCompassT" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                    <T k="stCompassD" />
                  </p>
                </div>
              </Link>
            </div>
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                <T k="stRecommendedT" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                <T k="stRecommendedD" />
              </p>
              <Link href="/app/hub" className="mt-3 inline-flex h-10 items-center rounded-xl bg-[#0d213f] px-4 text-sm font-bold text-white transition hover:bg-[#162f57]">
                <T k="stExplorePath" />
              </Link>
            </div>
          </section>
        )}

        {homeState === 'B' && focus && (
          <section className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">
              <T k="stStartT" />
            </div>
            <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
              <T k="stSpaceReady" vars={{ space: focus.def.name }} />
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
              <T k="stHowD" />
            </p>
            {focus.subject && (
              <p className="mt-2 text-sm font-semibold text-[#0d213f]">
                <T k="stNextStepPre" /> <SubjectName space={focus} />
              </p>
            )}
            <Link
              href={focus.def.home}
              className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
            >
              <T k="stOpenSpace" />
            </Link>
          </section>
        )}

        {homeState === 'C' && focus && (
          <section className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">
              <T k="stContinueT" />
            </div>
            <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">{focus.def.name}</div>
            {focus.subject ? (
              <>
                <p className="mt-2 text-sm font-semibold text-[#0d213f]">
                  <T k="stNextStepPre" /> <SubjectName space={focus} />
                </p>
                <ContentLine space={focus} />
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                <T k="stHowD" />
              </p>
            )}
            <Link
              href={focus.def.home}
              className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
            >
              <T k="stResume" />
            </Link>
          </section>
        )}

        {homeState === 'D' && focus && (
          <section className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">
              <T k="stPickUpT" />
            </div>
            <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">{focus.def.name}</div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
              <T k="stPickUpD" />
            </p>
            {focus.subject && (
              <>
                <p className="mt-2 text-sm font-semibold text-[#0d213f]">
                  <T k="stLastActPre" /> <SubjectName space={focus} />
                  {focus.lastActivityAt ? ` · ${fmtDate(focus.lastActivityAt)}` : ''}
                </p>
                <ContentLine space={focus} />
              </>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={focus.def.home}
                className="inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
              >
                <T k="stResume" />
              </Link>
              <Link
                href={focus.def.home}
                className="inline-flex h-11 items-center rounded-xl border border-[#d7dee8] bg-white px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#f7f8fa]"
              >
                <T k="stWarmUp" />
              </Link>
            </div>
          </section>
        )}

        {/* ── My Hangar (prévia) — no estado A, honestamente vazio ── */}
        <section aria-label="My Hangar" className="space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="eyebrow">
              <T k="stMyHangarT" />
            </div>
            <Link href="/app/my-hangar" className="text-sm font-bold text-[#92400e] hover:underline">
              <T k="stOpenMyHangar" />
            </Link>
          </div>
          {active.length === 0 ? (
            <div className="rounded-[26px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-5">
              <div className="font-display text-base font-extrabold text-[#0d213f]">
                <T k="stNoSpacesT" />
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#64748b]">
                <T k="stNoSpacesD" />
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {active.slice(0, 3).map((s) => (
                <SpaceCard key={s.def.id} space={s} />
              ))}
            </div>
          )}
        </section>

        {/* ── Conquistas — dois cartões separados; escondido no estado A ── */}
        {homeState !== 'A' && focus && <Achievements focus={focus} />}
        {homeState === 'B' && focus && !focus.latestExam && !focus.subject && (
          <section aria-label="Achievements" className="space-y-3">
            <div className="eyebrow">
              <T k="stAchT" />
            </div>
            <p className="text-sm leading-relaxed text-[#64748b]">
              <T k="stNoResults" />
            </p>
            {!focus.progressTracked && (
              <p className="text-sm leading-relaxed text-[#64748b]">
                <T k="mhProgressNA" />
              </p>
            )}
          </section>
        )}

        {/* ── Explore — famílias não detidas, abaixo dos espaços ── */}
        {exploreFamilies.length > 0 && (
          <section aria-label="Explore" className="space-y-3">
            <div className="eyebrow">
              <T k="stExploreT" />
            </div>
            <p className="text-sm text-[#64748b]">
              <T k="stExploreD" />
            </p>
            <div className="flex flex-wrap gap-2">
              {exploreFamilies.map((f) => (
                <Button key={f.id} asChild variant="outline" className="btn-outline-light h-10">
                  <Link href={f.homeRoute!}>{f.name}</Link>
                </Button>
              ))}
            </div>
          </section>
        )}

        {/* ── Recursos — a fileira do Lobby antigo, mantida por paridade
            de destinos (guias, instruções, ajuda, feedback, about,
            termos, privacidade continuam a ≤1 clique de /app). ── */}
        <div className="border-t border-[#d7dee8] pt-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            <T k="chResources" />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.becomeAme}>
                <T k="pgHowToBecome" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.becomeAp}>
                <T k="pgHowToBecomeAp" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.becomeMma}>
                <T k="pgHowToBecomeMma" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.becomeEasa}>
                <T k="pgHowToBecomeEasa" />
              </Link>
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button asChild size="sm" className="btn-amber h-10">
              <Link href={ROUTES.instructions}>
                <T k="pgAppInstructions" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.help}>
                <T k="pgSupportHelp" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.feedback}>
                <T k="chSendFeedback" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.about}>
                <T k="hmAbout" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.terms}>
                <T k="prTerms" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="btn-outline-light h-10">
              <Link href={ROUTES.privacy}>
                <T k="prPrivacy" />
              </Link>
            </Button>
          </div>
        </div>

        {/* ── Around the Hangar — itens reais recentes, portas (sem contadores) ── */}
        <section aria-label="Around the Hangar" className="space-y-3">
          <div className="eyebrow">
            <T k="stAroundT" />
          </div>
          <p className="text-sm text-[#64748b]">
            <T k="stAroundD" />
          </p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Link href={forumActivity.latest ? ROUTES.forum : ROUTES.hubOne} className="card-link-focus block transition hover:-translate-y-0.5">
              <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Hub One · Forum</div>
                <div className="mt-2 text-sm font-semibold leading-snug text-[#0d213f]">
                  {forumActivity.latest?.title ?? hubActivity.latest?.title ?? '—'}
                </div>
                <div className="mt-auto pt-3 text-sm font-bold text-[#92400e]">
                  <T k="stJoin" />
                </div>
              </div>
            </Link>
            <Link href={ROUTES.history} className="card-link-focus block transition hover:-translate-y-0.5">
              <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">History of Aviation</div>
                <div className="mt-2 text-sm font-semibold leading-snug text-[#0d213f]">
                  {historyActivity.latest?.title ?? '—'}
                </div>
                <div className="mt-auto pt-3 text-sm font-bold text-[#92400e]">
                  <T k="stRead" />
                </div>
              </div>
            </Link>
            <Link href={ROUTES.news} className="card-link-focus block transition hover:-translate-y-0.5">
              <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Aviation News</div>
                <div className="mt-2 text-sm font-semibold leading-snug text-[#0d213f]">
                  {headlines[0]
                    ? `${formatEditorialDate(headlines[0].publishedAt ?? headlines[0].createdAt)} — ${headlines[0].title}`
                    : '—'}
                </div>
                <p className="mt-1 text-sm text-[#64748b]">
                  <T k="stNewsD" />
                </p>
                <div className="mt-auto pt-3 text-sm font-bold text-[#92400e]">
                  <T k="stOpenNews" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
