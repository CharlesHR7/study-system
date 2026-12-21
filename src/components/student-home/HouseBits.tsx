import Link from 'next/link';
import Image from 'next/image';

import { T, type DictKey } from '@/lib/i18n';
import type { HouseEntryWithState, HouseOverview } from '@/lib/houseCatalogServer';
import { CardArtBand, ProgressBar } from './SpaceBits';
import { LocalizedDate } from './LocalizedDate';

// A faixa visual vive em SpaceBits (peça partilhada); re-exportada
// daqui porque SubjectCards e a página do curso FAM a importam
// deste módulo.
export { CardArtBand } from './SpaceBits';

// Peças da hierarquia CASAS → LICENÇAS (dono, 21/dez/2026):
// a Student Home apresenta as CASAS como cartões de entrada (nome,
// emblema, contagens reais do que a casa contém) — um clique entra
// na casa. A página da casa apresenta TODAS as suas licenças/provas/
// cursos em cartões visuais com enquadramento de POSSE ("Os seus
// módulos" e família) e estado honesto por cartão: liberado abre
// (com progresso quando existe); sem passe ("available") abre a
// casa da licença TAMBÉM — com o selo "Não adquirido"; só o
// expirado vai para a renovação em /pricing. Um controlo por
// destino: o cartão é ele próprio o link (correcção da Adenda 2,
// 21/dez/2026 — o "BLOQUEADO" com cadeado era a queixa do dono
// na própria conta, sobre licenças onde ele tem acesso).

/**
 * Cartão de casa na Student Home — com a arte da casa no topo
 * (frente da arte dos cartões, 21/dez/2026 14:00). O estado NÃO se
 * escreve no cartão (adenda 14:01): casa sem nada liberado = arte
 * a preto e branco + cadeado; casa com algo do aluno = arte a
 * cores. O selo de contagem "x/y LIBERADO" saiu pela mesma regra.
 */
export function HouseCard({ house }: { house: HouseOverview }) {
  const locked = house.unlocked === 0;
  return (
    <Link
      href={house.homeRoute}
      className="card-link-focus block h-full transition hover:-translate-y-0.5"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
        <CardArtBand art={house.art} emblem={house.emblem} label="" locked={locked} />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-3">
            <Image src={house.emblem} alt="" width={48} height={48} className="h-12 w-12 shrink-0" aria-hidden />
            <div className="min-w-0">
              <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{house.name}</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-[#0d213f]">
            <span>
              <T k="hsCountQuestions" vars={{ n: String(house.questions) }} />
            </span>
            {house.sheets > 0 && (
              <span>
                <T k="hsCountSheets" vars={{ n: String(house.sheets) }} />
              </span>
            )}
            <span>
              <T k={house.itemsKey} vars={{ n: String(house.items) }} />
            </span>
          </div>
          <div className="mt-auto pt-4">
            <span className="inline-flex h-10 items-center rounded-xl bg-[#0d213f] px-4 text-sm font-bold text-white">
              <T k="hsEnterHouse" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Rótulo curto do cartão (código da licença/prova, quando o nome o traz). */
function shortLabel(entry: HouseEntryWithState): string {
  const paren = entry.name.match(/\(([^)]+)\)/)?.[1];
  if (paren) return paren;
  const afterDash = entry.name.split('—')[1]?.trim();
  if (afterDash) return afterDash.split(' ').slice(0, 2).join(' ');
  return entry.name.split(' ')[0];
}

function EntryBody({ entry }: { entry: HouseEntryWithState }) {
  return (
    <>
      <div className="min-w-0">
        <div className="font-display text-base font-extrabold leading-tight tracking-tight text-[#0d213f] sm:text-lg">
          {entry.name}
        </div>
        <div className="mt-0.5 truncate text-xs text-[#64748b]">
          {entry.metaKey ? <T k={entry.metaKey as DictKey} /> : entry.meta}
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-semibold text-[#0d213f]">
        {entry.questions !== null && (
          <span>
            <T k="hsCountQuestions" vars={{ n: String(entry.questions) }} />
          </span>
        )}
        {entry.modules !== null && (
          <span>
            <T k="hsCountModules" vars={{ n: String(entry.modules) }} />
          </span>
        )}
        {entry.lessons !== null && (
          <span>
            <T k="hsCountLessons" vars={{ n: String(entry.lessons) }} />
          </span>
        )}
      </div>
      {entry.state === 'active' && entry.validUntil && (
        <p className="mt-2 text-xs text-[#64748b]">
          <T k="stValidUntilPre" /> <LocalizedDate iso={entry.validUntil} />
        </p>
      )}
      {entry.state === 'active' && entry.subject && (
        <div className="mt-3">
          {entry.subject.total !== null && (
            <p className="text-sm text-[#64748b]">
              <T k="stSeenOf" vars={{ seen: String(entry.subject.seen), total: String(entry.subject.total) }} />{' '}
              {entry.subject.masteredPct !== null && (
                <T k="stMastered" vars={{ pct: String(entry.subject.masteredPct) }} />
              )}
            </p>
          )}
          <div className="mt-2">
            <ProgressBar
              seen={entry.subject.seen}
              total={entry.subject.total}
              masteredPct={entry.subject.masteredPct}
            />
          </div>
        </div>
      )}
      {entry.state === 'active' && !entry.progressTracked && (
        <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
          <T k="mhProgressNA" />
        </p>
      )}
    </>
  );
}

/** Cartão de licença/prova/curso na página da casa — modelo
 * empilhado (dono, 21/dez/2026): foto/arte no topo, rótulo curto,
 * título grande, linha de contagens. O estado NÃO vai escrito:
 * lê-se na faixa (cores = do aluno; preto e branco + cadeado =
 * sem passe ou caducado — adenda 21/dez/2026 14:01). */
export function CatalogCard({ entry }: { entry: HouseEntryWithState }) {
  // Estado visual, nunca escrito (adenda 21/dez/2026 14:01): sem
  // passe ('available') ou caducado ('expired') = arte a preto e
  // branco + cadeado; do aluno ('active'/'free') = arte a cores.
  const locked = entry.state === 'available' || entry.state === 'expired';
  const band = (
    <CardArtBand art={entry.art} emblem={entry.emblem} label={shortLabel(entry)} locked={locked} />
  );
  // 'available' abre como os outros (Adenda 2, 21/dez/2026): a casa
  // da licença é navegável e é onde o UnlockCard apresenta o passe —
  // mandar o aluno para /pricing com um cadeado era a mentira do
  // "BLOQUEADO". Só 'expired' fica no cartão de renovação abaixo
  // (passe que existiu e caducou).
  if (entry.state === 'active' || entry.state === 'free' || entry.state === 'available') {
    return (
      <Link href={entry.home} className="card-link-focus block h-full transition hover:-translate-y-0.5">
        <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#d7dee8] bg-white shadow-sm">
          {band}
          <div className="flex flex-1 flex-col p-4">
            <EntryBody entry={entry} />
            <div className="mt-auto pt-3">
              <span className="inline-flex h-9 items-center rounded-xl bg-[#f59e0b] px-3.5 text-sm font-bold text-[#0d213f]">
                <T k="stOpenSpace" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
      {band}
      <div className="flex flex-1 flex-col p-4">
        <EntryBody entry={entry} />
        <div className="mt-auto pt-3">
          <Link
            href="/pricing"
            className="inline-flex h-9 items-center rounded-xl bg-[#0d213f] px-3.5 text-sm font-bold text-white transition hover:bg-[#162f57]"
          >
            {entry.state === 'expired' ? <T k="mhRenew" /> : <T k="hsUnlock" />}
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Grelha do catálogo da casa, com título de POSSE (a família de
 * chaves hsYour*): a casa apresenta o que tem como sendo do aluno,
 * com o estado por cartão — nunca cabeçalho de montra.
 */
export function HouseCatalog({
  titleKey,
  entries,
}: {
  titleKey: DictKey;
  entries: HouseEntryWithState[];
}) {
  return (
    <section aria-label="House catalogue" className="space-y-3">
      <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
        <T k={titleKey} />
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {entries.map((e) => (
          <CatalogCard key={e.id} entry={e} />
        ))}
      </div>
    </section>
  );
}
