import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubLobbyActivity, getHubProfile, getHubUser, hubPinDescriptors } from '@/lib/hub/server';
import { getForumDoorStats, getForumLobbyActivity } from '@/lib/forum/server';
import { getValidationQueue, hasQueueRights } from '@/lib/hub/queue';
import { formatEditorialDate, getHistoryLobbyActivity, getHistoryTimeline, getLatestNews, getNewsLobbyActivity } from '@/lib/editorial';
import ChooserDoors from '@/components/chooser/ChooserDoors';
import CommunityStats from '@/components/community/CommunityStats';
import HistoryCardSignal from '@/components/history/HistoryCardSignal';
import NewsCardSignal from '@/components/news/NewsCardSignal';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

/**
 * ANTE-SALA do Hangar 101 (Charles, 2026-11-29): o destino pós-login.
 * Antes, quem logava caía direto dentro do AME One; agora cai no
 * saguão do guarda-chuva e ESCOLHE a porta — AME, FAM e Hub no ar;
 * FAA One e ANAC One entraram no ar em 30/nov/2026 e o EASA One em
 * 12/dez/2026: as cinco famílias estão no ar (o estado de cada porta
 * lê-se do registo lib/families). Uma conta,
 * um login; cada One é a sua própria área (portaria da família).
 *
 * A ante-sala também é a porta da vida editorial do site: Aviation
 * News (últimas manchetes) e History of Aviation vivem no nível do
 * Hangar 101 e se entra por aqui. Superfícies editoriais são inglês
 * fixo (regra dele); o resto da cromagem segue o i18n EN/PT/ES.
 *
 * Nenhuma URL muda: /app continua /app — o que muda é o DESTINO do
 * login (e o conteúdo desta home), não os endereços das áreas.
 */
export default async function AppHomePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [profile, headlines, timeline, hubActivity, forumDoor, forumActivity, historyActivity, newsActivity] = await Promise.all([
    getHubProfile(user),
    getLatestNews(3),
    getHistoryTimeline(),
    getHubLobbyActivity(user.id),
    getForumDoorStats(),
    getForumLobbyActivity(user.id),
    getHistoryLobbyActivity(),
    getNewsLobbyActivity(),
  ]);
  const hubPins = hubPinDescriptors(profile);
  // Trabalho esperando o especialista/moderador: a porta do Hub mostra
  // a contagem e entra direto na fila (ver ChooserDoors).
  const hubPendingCount = hasQueueRights(profile)
    ? (await getValidationQueue(user, profile)).length
    : 0;

  const historyLine =
    timeline.length === 0
      ? 'The timeline is being built — the first entries are coming.'
      : timeline.length === 1
        ? `From ${timeline[0].year} — the first entry is on the timeline.`
        : `From ${timeline[0].year} to ${timeline[timeline.length - 1].year} · ${timeline.length} entries on the timeline.`;

  return (
    <div className="py-2">
      {/* AD-02 (Missão 4): largura ÚNICA da casa dentro do app =
          os 1280px (max-w-7xl) do layout — cabeçalho e conteúdo
          alinhados. O wrapper max-w-6xl aninhado que aqui vivia foi
          removido; esta página herda a largura do <main> do layout.
          (A landing é superfície própria e auto-consistente a
          1152px — cabeçalho, herói, corpo e rodapé todos a
          max-w-6xl; não foi unificada, ver registo da Missão 4.) */}
      <div className="space-y-8">
        {/* Cabeçalho do saguão — o suricato recebe; os emblemas marcam os mundos. */}
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
            <Image src="/mascot.webp" alt="Hangar 101" width={64} height={64} priority />
          </div>
          <div className="space-y-0.5">
            <div className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f]">
              HANGAR 101
            </div>
            <div className="text-sm text-[#64748b]">
              <T k="chSub" />
            </div>
            <div className="text-base font-semibold text-[#0d213f]">
              <T k="chChoose" />
            </div>
            {/* AD-13 (Missão 4): orientação de primeira vez — UMA
                linha discreta no cabeçalho, no padrão de pílulas que
                a casa já usa no rodapé do saguão (btn-amber), a
                apontar para /instructions. Nada de tutorial novo. */}
            <div className="pt-1">
              <Button asChild size="sm" className="btn-amber h-10">
                <Link href={ROUTES.instructions}>
                  <T k="chNewHere" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* NF-02 (dono, 3/dez): contadores públicos da comunidade —
            os mesmos números reais da landing, de /api/community/stats;
            o componente esconde-se em caso de erro. */}
        <CommunityStats variant="light" />

        {/* As portas — um controle por destino. */}
        <ChooserDoors
          hubPins={hubPins}
          hubPoints={profile.pointsBalance}
          hubValidated={profile.validatedTotal}
          hubPendingCount={hubPendingCount}
          hubActivity={hubActivity}
          forumStats={forumDoor}
          forumActivity={forumActivity}
        />

        {/* Vida editorial — inglês fixo, nível Hangar 101.
            AD-01 (Missão 4): a faixa ganha o mesmo rótulo de grupo
            das portas (eyebrow mono; chave hmEditorialLabel já usada
            na landing) — o rótulo é cromagem da interface (traduzida,
            como o cartão da Library); o CONTEÚDO editorial continua
            em inglês fixo, regra do dono (ver AD-16). */}
        <section aria-label="Editorial" className="space-y-4">
          <div className="eyebrow">
            <T k="hmEditorialLabel" />
          </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Link href={ROUTES.news} className="card-link-focus block transition hover:-translate-y-0.5">
            <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/emblems/news.png"
                  alt="Aviation News"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0"
                  aria-hidden
                />
                <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                  Aviation News
                </div>
              </div>
              {headlines.length === 0 ? (
                <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
                  No news yet — the first stories from the world of aviation are on their way.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {headlines.map((h) => (
                    <li key={h.id} className="flex items-baseline gap-3">
                      <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-[#d97706]">
                        {formatEditorialDate(h.publishedAt ?? h.createdAt)}
                      </span>
                      <span className="text-sm font-semibold leading-snug text-[#0d213f]">{h.title}</span>
                    </li>
                  ))}
                </ul>
              )}
              {/* Sinal de novidade (AD-14, Missão 4): a mesma pílula
                  verde do Hub/fórum/History — notícias novas desde a
                  última visita à secção (NewsCardSignal). */}
              {/* AD-03: sinal ancorado ao fundo do cartão. */}
              <div className="mt-auto">
                <NewsCardSignal activity={newsActivity} />
              </div>
            </div>
          </Link>

          <Link href={ROUTES.history} className="card-link-focus block transition hover:-translate-y-0.5">
            <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/emblems/history.png"
                  alt="History of Aviation"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0"
                  aria-hidden
                />
                <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                  History of Aviation
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
                Manufacturers and aircraft, in chronological order.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0d213f]">{historyLine}</p>
              {/* Sinal de novidade (Charles, 2026-12-03): o mesmo selo
                  verde + aperitivo dos cartões do Hub e do fórum —
                  histórias novas desde a última visita à secção. */}
              {/* AD-03: sinal ancorado ao fundo do cartão. */}
              <div className="mt-auto">
                <HistoryCardSignal activity={historyActivity} />
              </div>
            </div>
          </Link>
        </div>

        {/* Biblioteca de Referências — abaixo do History, no MESMO
            layout das linhas editoriais (Charles, 2026-11-29: "coloca
            o Library & Support abaixo do History com o mesmo layout").
            Saiu da grade de portas: na ante-sala ela aparece UMA vez,
            aqui. Documentos públicos hospedados pra download. */}
        <Link href={ROUTES.library} className="card-link-focus block transition hover:-translate-y-0.5">
          <div className="h-full rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <Image
                src="/emblems/library.png"
                alt="Library & Support"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0"
                aria-hidden
              />
              <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
                <T k="chLibName" />
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
              <T k="chLibDesc" />
            </p>
            <p className="mt-2 text-sm font-semibold text-[#0d213f]">
              <T k="chLibState" />
            </p>
          </div>
        </Link>
        </section>

        {/* AD-12 (Missão 4): todas as pílulas desta página (cabeçalho
            do saguão + recursos) têm h-10 = alvo de toque de 40px;
            o `sm` global (32px) fica reservado a superfícies de
            rato/admin e não foi alterado. */}
        {/* Recursos — guias e utilidades em botões visíveis no rodapé
            do saguão (Charles, 2026-12-01: a lista de links em texto
            era praticamente invisível — "se o usuário não sabe, nunca
            vai achar"). Mesmo estilo da fileira de botões do rodapé da
            página de Help: guias em pílulas brancas de destaque e o
            resto em pílulas menores da mesma família, com Instruções
            em âmbar. Um controle por destino. */}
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
      </div>
    </div>
  );
}
