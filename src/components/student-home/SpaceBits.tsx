import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';

import { T, type DictKey } from '@/lib/i18n';
import { groupSpacesByHouse } from '@/lib/spaces';
import type { UserSpace } from '@/lib/spacesServer';
import { cardArtFor } from '@/lib/cardArt';
import { LocalizedDate } from '@/components/student-home/LocalizedDate';

// Peças partilhadas da Student Home e do My Hangar (Etapa 2 do
// redesign): cartão de espaço + as duas medidas SEMPRE separadas
// (seen/mastered numa linha rotulada; resultado de exame noutra) —
// nenhum número agregado de "progresso geral" existe nestas peças.
// Datas: SEMPRE via LocalizedDate (idioma activo) — o fmtDate antigo
// fixava 'en' e mostrava "Dec 29, 2026" na interface PT (QA do dono,
// 21/dez/2026).

export function SubjectName({ space }: { space: UserSpace }) {
  if (!space.subject) return null;
  // Chave do dicionário → título do curso (dados) → NADA. O moduleId
  // cru ("fam-a320-m04") é código interno e nunca chega ao aluno
  // (QA logado, 21/dez/2026).
  if (space.subject.nameKey) return <T k={space.subject.nameKey} />;
  if (space.subject.nameText) return <>{space.subject.nameText}</>;
  return null;
}

/** Linha de progresso de conteúdo: seen e mastered rotulados em separado. */
export function ContentLine({ space }: { space: UserSpace }) {
  const s = space.subject;
  if (!s) return null;
  return (
    <p className="text-sm text-[#64748b]">
      {s.total !== null && (
        <>
          <T k="stSeenOf" vars={{ seen: String(s.seen), total: String(s.total) }} />{' '}
        </>
      )}
      {s.total === null && (
        <>
          <T k="stSeenOnly" vars={{ seen: String(s.seen) }} />{' '}
        </>
      )}
      {s.masteredPct !== null && <T k="stMastered" vars={{ pct: String(s.masteredPct) }} />}
    </p>
  );
}

/**
 * Barra de progresso de conteúdo (novo padrão, 20/dez/2026): duas
 * medidas separadas, como na ContentLine — dominado (âmbar) e visto
 * ainda não dominado (cinzento), sobre o total do banco da matéria.
 */
export function ProgressBar({
  seen,
  total,
  masteredPct,
}: {
  seen: number;
  total: number | null;
  masteredPct: number | null;
}) {
  if (total === null || total <= 0) return null;
  const seenPct = Math.min(100, (seen / total) * 100);
  const mastered = Math.min(masteredPct ?? 0, seenPct);
  return (
    <div
      className="flex h-2 overflow-hidden rounded-full bg-[#e6ebf1]"
      role="img"
      aria-label={`${seen}/${total}`}
    >
      <div className="h-full bg-[#f59e0b]" style={{ width: `${mastered}%` }} />
      <div
        className="h-full bg-[#94a3b8]"
        style={{ width: `${Math.max(0, seenPct - mastered)}%` }}
      />
    </div>
  );
}

/**
 * Faixa visual do cartão (padrão do dono, 21/dez/2026, sobre a
 * referência Lockwire — estrutura sim, marca não): arte do assunto
 * sobre blueprint navy da casa. Arte = public/card-art (gerada em
 * casa, registada no card-art-registry); sem arte válida, a faixa é
 * o blueprint com o emblema — nunca foto sem direitos.
 *
 * ESTADO (adenda 21/dez/2026 14:01): o cartão NÃO escreve o estado
 * de acesso. `locked` lê-se visualmente — arte a preto e branco,
 * sem vida, + cadeado visível sobre a faixa; cartão do aluno = arte
 * a cores, viva. O estado continua dito na página que o cartão abre.
 */
export function CardArtBand({
  art,
  emblem,
  label,
  locked = false,
}: {
  art: string | null;
  emblem: string;
  label: string;
  locked?: boolean;
}) {
  return (
    <div className="relative h-28 shrink-0 overflow-hidden bg-[#0b1e3a] sm:h-32">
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
        <Image
          src={art}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={`object-cover ${locked ? 'grayscale' : ''}`}
          aria-hidden
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src={emblem}
            alt=""
            width={72}
            height={72}
            className={`h-[72px] w-[72px] drop-shadow ${locked ? 'opacity-50 grayscale' : ''}`}
            aria-hidden
          />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0b1e3a]/70 to-transparent" aria-hidden />
      {label && (
        <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-md bg-[#0b1e3a]/85 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
          {label}
        </span>
      )}
      {locked && (
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1e3a]/85 shadow-md ring-1 ring-white/40">
          <Lock className="h-4.5 w-4.5 text-white" aria-hidden />
        </span>
      )}
    </div>
  );
}

export function SpaceCard({ space, quiet = false }: { space: UserSpace; quiet?: boolean }) {
  const d = space.def;
  const locked = space.state !== 'active';
  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-[26px] border shadow-sm ${
        quiet ? 'border-[#e2e8f0] bg-[#f7f8fa]' : 'border-[#d7dee8] bg-white'
      }`}
    >
      <CardArtBand art={cardArtFor(d.id)} emblem={d.emblem} label="" locked={locked} />
      <div className="flex flex-1 flex-col p-5">
      <div className="flex items-center gap-2.5">
        <Image src={d.emblem} alt="" width={40} height={40} className="h-10 w-10 shrink-0" aria-hidden />
        <div className="min-w-0">
          <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">{d.name}</div>
          <div className="line-clamp-2 text-xs text-[#64748b]">
            {d.metaKey ? <T k={d.metaKey as DictKey} /> : d.meta}
          </div>
        </div>
      </div>
      {space.state === 'active' && space.validUntil && (
        <p className="mt-2 text-xs text-[#64748b]">
          <T k="stValidUntilPre" /> <LocalizedDate iso={space.validUntil} />
        </p>
      )}
      {space.state === 'active' && space.lastActivityAt && (
        <p className="mt-2 text-xs text-[#64748b]">
          <T k="stLastStudiedPre" /> <LocalizedDate iso={space.lastActivityAt} />
        </p>
      )}
      {space.state === 'expired' && space.validUntil && (
        <p className="mt-2 text-xs text-[#64748b]">
          <T k="mhEndedPre" /> <LocalizedDate iso={space.validUntil} />
        </p>
      )}
      {space.subject && (
        <div className="mt-3">
          <p className="text-sm font-semibold text-[#0d213f]">
            <SubjectName space={space} />
          </p>
          <ContentLine space={space} />
          <div className="mt-2">
            <ProgressBar
              seen={space.subject.seen}
              total={space.subject.total}
              masteredPct={space.subject.masteredPct}
            />
          </div>
        </div>
      )}
      {!space.progressTracked && (
        <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
          <T k="mhProgressNA" />
        </p>
      )}
      <div className="mt-auto pt-4">
        {space.state === 'expired' ? (
          <Link
            href="/pricing"
            className="inline-flex h-10 items-center rounded-xl bg-[#0d213f] px-4 text-sm font-bold text-white transition hover:bg-[#162f57]"
          >
            <T k="mhRenew" />
          </Link>
        ) : (
          <Link
            href={space.state === 'active' ? d.home : '/pricing'}
            className="inline-flex h-10 items-center rounded-xl bg-[#f59e0b] px-4 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
          >
            {space.state === 'active' ? <T k="stOpenSpace" /> : <T k="mhExplorePlans" />}
          </Link>
        )}
      </div>
      </div>
    </div>
  );
}

/**
 * Espaços AGRUPADOS POR CASA (regra do dono, 21/dez/2026): cada casa
 * é um grupo com o nome da casa como título e TODOS os espaços dela
 * — a casa mostra o que tem para oferecer, nunca uma lista corrida
 * misturada. A ordem dentro do grupo é a da lista recebida (a ordem
 * fixa canónica da read-model). `footer` rende conteúdo por espaço
 * sob o cartão (ex.: a nota de base partilhada ANAC no My Hangar).
 */
export function SpaceGroups({
  spaces,
  quiet = false,
  footer,
}: {
  spaces: UserSpace[];
  quiet?: boolean;
  footer?: (space: UserSpace) => ReactNode;
}) {
  const groups = groupSpacesByHouse(spaces);
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.house.family} className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Image src={g.house.emblem} alt="" width={28} height={28} className="h-7 w-7 shrink-0" aria-hidden />
            <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{g.house.name}</div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {g.spaces.map((s) => (
              <div key={s.def.id}>
                <SpaceCard space={s} quiet={quiet} />
                {footer?.(s)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
