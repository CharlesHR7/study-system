import Link from 'next/link';
import Image from 'next/image';

import { T, type DictKey } from '@/lib/i18n';
import type { HouseInfo } from '@/lib/houseCatalog';
import type { HouseEntryWithState, HouseOverview } from '@/lib/houseCatalogServer';
import { ProgressBar } from './SpaceBits';
import { LocalizedDate } from './LocalizedDate';

// Peças da hierarquia CASAS → LICENÇAS (dono, 21/dez/2026):
// a Student Home apresenta as CASAS como cartões de entrada (nome,
// emblema, contagens reais do que a casa contém) — um clique entra
// na casa. A página da casa apresenta TODAS as suas licenças/provas/
// cursos em cartões visuais com enquadramento de POSSE ("Os seus
// módulos" e família) e estado honesto por cartão: liberado abre
// (com progresso quando existe); sem passe ("available") abre
// TAMBÉM — no nível gratuito, como as páginas de módulo fazem —
// com o selo "Não adquirido"; só o expirado vai para a renovação
// em /pricing. Um controlo por destino: o cartão é ele próprio o
// link (correcção da Adenda 2, 21/dez/2026 — o "BLOQUEADO" com
// cadeado para licenças que o aluno abre no nível gratuito era a
// queixa do dono na própria conta).

/** Cartão de casa na Student Home. */
export function HouseCard({ house }: { house: HouseOverview }) {
  return (
    <Link
      href={house.homeRoute}
      className="card-link-focus block h-full transition hover:-translate-y-0.5"
    >
      <div className="flex h-full flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <Image src={house.emblem} alt="" width={48} height={48} className="h-12 w-12 shrink-0" aria-hidden />
          <div className="min-w-0">
            <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{house.name}</div>
          </div>
          {house.unlocked > 0 && (
            <span className="ml-auto shrink-0 rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#166534]">
              {house.unlocked}/{house.items} <T k="hsUnlocked" />
            </span>
          )}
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
    </Link>
  );
}

/**
 * Faixa visual do cartão (padrão do dono, 21/dez/2026, sobre a
 * referência Lockwire — estrutura sim, marca não): foto/arte do
 * assunto sobre blueprint navy da casa. Arte = public/study-sheets-art
 * (gerada em casa, registada no media-registry); sem arte válida, a
 * faixa é o blueprint com o emblema — nunca foto sem direitos.
 */
export function CardArtBand({ art, emblem, label }: { art: string | null; emblem: string; label: string }) {
  return (
    <div className="relative h-28 overflow-hidden bg-[#0b1e3a] sm:h-32">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(147,178,224,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(147,178,224,0.25) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden
      />
      {art ? (
        <Image src={art} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" aria-hidden />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <Image src={emblem} alt="" width={72} height={72} className="h-[72px] w-[72px] drop-shadow" aria-hidden />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0b1e3a]/70 to-transparent" aria-hidden />
      {label && (
        <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-md bg-[#0b1e3a]/85 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
          {label}
        </span>
      )}
    </div>
  );
}

function StateChip({ entry }: { entry: HouseEntryWithState }) {
  if (entry.state === 'active')
    return (
      <span className="shrink-0 rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#166534]">
        <T k="hsUnlocked" />
      </span>
    );
  if (entry.state === 'free')
    return (
      <span className="shrink-0 rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#166534]">
        <T k="hsFree" />
      </span>
    );
  if (entry.state === 'expired')
    return (
      <span className="shrink-0 rounded-full bg-[#fee2e2] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#991b1b]">
        <T k="stExpired" />
      </span>
    );
  // 'available' = sem passe e sem actividade AINDA — mas NÃO é um
  // cadeado (QA do dono na conta dele, 21/dez/2026 — Adenda 2): no
  // modelo de acesso que as páginas de módulo aplicam (getUserAccess
  // + canAccessModule), o nível gratuito ABRE todas as licenças com
  // limites; "BLOQUEADO" aqui dizia ao dono que ele não podia entrar
  // onde ele estuda todos os dias. O selo honesto é o da read-model:
  // "Não adquirido" (mhNotOwned, o mesmo do SpaceCard) — e o cartão
  // abre a casa da licença, como as páginas fazem.
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e2e8f0] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
      <T k="mhNotOwned" />
    </span>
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
 * título grande, linha de contagens, selo de estado sobre a faixa. */
export function CatalogCard({ entry }: { entry: HouseEntryWithState }) {
  const band = (
    <div className="relative">
      <CardArtBand art={entry.art} emblem={entry.emblem} label={shortLabel(entry)} />
      <span className="absolute right-3 top-3">
        <StateChip entry={entry} />
      </span>
    </div>
  );
  // 'available' abre como os outros (Adenda 2, 21/dez/2026): a casa
  // da licença é onde o nível gratuito estuda e onde o UnlockCard
  // apresenta o passe — mandar o aluno para /pricing com um cadeado
  // era a mentira do "BLOQUEADO". Só 'expired' fica no cartão de
  // renovação abaixo (passe que existiu e caducou).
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
