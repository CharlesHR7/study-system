'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { useLang, type DictKey } from '@/lib/i18n';
import { ROOM_LANGUAGES, ROOM_VISIBILITIES } from '@/lib/rooms/core';
import { Button } from '@/components/ui/button';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

async function postJson(url: string, body: Record<string, unknown>, method = 'POST') {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok && !!data?.ok, data };
}

const ERR_KEY: Record<string, DictKey> = {
  forbidden: 'rmErrForbidden',
  reserved: 'rmErrReserved',
  'slug-taken': 'rmErrSlugTaken',
  invalid: 'rmErrInvalid',
  unavailable: 'rmErrUnavailable',
  'no-account': 'rmAppointErrNoAccount',
};

// ─── Criar sala ──────────────────────────────────────────────────────

export function NewRoomForm() {
  const { t } = useLang();
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('pt');
  const [visibility, setVisibility] = useState('public');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { ok, data } = await postJson('/api/hub-one/rooms', {
      name,
      description,
      language,
      visibility,
    });
    setBusy(false);
    if (ok && data?.slug) {
      router.push(`/app/hub-one/rooms/${data.slug}`);
      return;
    }
    const code = typeof data?.code === 'string' ? data.code : 'invalid';
    setError(t(ERR_KEY[code] ?? 'rmErrInvalid'));
  }

  const visLabel: Record<string, DictKey> = {
    public: 'rmVisPublic',
    unlisted: 'rmVisUnlisted',
    invite: 'rmVisInvite',
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="text-sm font-semibold text-[#0d213f]">{t('rmFormName')}</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          required
          className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-[#0d213f]">{t('rmFormDescription')}</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={1000}
          rows={3}
          className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{t('rmFormLanguage')}</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
          >
            {ROOM_LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l === 'pt' ? 'Português' : l === 'en' ? 'English' : l === 'es' ? 'Español' : 'Français'}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{t('rmFormVisibility')}</label>
          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
          >
            {ROOM_VISIBILITIES.map((v) => (
              <option key={v} value={v}>
                {t(visLabel[v])}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && <p className="text-sm font-semibold text-[#b91c1c]">{error}</p>}
      <Button type="submit" disabled={busy} className="btn-amber h-10">
        {t('rmFormCreate')}
      </Button>
    </form>
  );
}

// ─── Conversa: abrir tópico / responder ─────────────────────────────

export function RoomPostForm({ roomId }: { roomId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { ok } = await postJson(`/api/hub-one/rooms/${roomId}/posts`, { title, body });
    setBusy(false);
    if (ok) {
      setTitle('');
      setBody('');
      router.refresh();
    } else {
      setError(t('rmErrUnavailable'));
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="text-sm font-semibold text-[#0d213f]">{t('rmNewPost')}</div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={160}
        required
        placeholder={t('rmPostTitle')}
        className="w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={8000}
        rows={4}
        required
        placeholder={t('rmPostBody')}
        className="w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
      />
      {error && <p className="text-sm font-semibold text-[#b91c1c]">{error}</p>}
      <Button type="submit" disabled={busy} className="btn-amber h-10">
        {t('rmSend')}
      </Button>
    </form>
  );
}

export function RoomReplyForm({ roomId, postId }: { roomId: string; postId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    const { ok } = await postJson(`/api/hub-one/rooms/${roomId}/replies`, { postId, body });
    setBusy(false);
    if (ok) {
      setBody('');
      router.refresh();
    }
  }

  return (
    <form onSubmit={submit} className="mt-3 flex gap-2">
      <input
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={8000}
        placeholder={t('rmWriteReply')}
        className="min-w-0 flex-1 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
      />
      <Button type="submit" disabled={busy} variant="outline" className="btn-outline-light h-10 shrink-0">
        {t('rmReply')}
      </Button>
    </form>
  );
}

// ─── Denúncia (sala ou conteúdo) ─────────────────────────────────────

export function RoomFlagControl({
  roomId,
  postId,
  labelKey,
}: {
  roomId: string;
  postId?: string;
  labelKey: DictKey;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { ok } = await postJson(`/api/hub-one/rooms/${roomId}/flag`, {
      reason,
      postId: postId ?? null,
    });
    setBusy(false);
    if (ok) {
      setDone(true);
      setOpen(false);
    }
  }

  if (done) {
    return <p className="text-xs font-semibold text-[#15803d]">{t('rmFlagDone')}</p>;
  }
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs font-semibold text-[#64748b] underline underline-offset-2 hover:text-[#b91c1c]"
      >
        {t(labelKey)}
      </button>
    );
  }
  return (
    <form onSubmit={submit} className="mt-2 flex flex-wrap items-center gap-2">
      <input
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        maxLength={500}
        required
        placeholder={t('rmFlagReason')}
        className="min-w-0 flex-1 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
      />
      <Button type="submit" disabled={busy} size="sm" variant="outline" className="btn-outline-light h-9">
        {t('rmFlagSend')}
      </Button>
    </form>
  );
}

// ─── Remover conteúdo (dono / co-moderador / casa) ───────────────────

export function RoomDeleteButton({
  roomId,
  postId,
  replyId,
}: {
  roomId: string;
  postId?: string;
  replyId?: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onClick() {
    setBusy(true);
    await postJson(
      `/api/hub-one/rooms/${roomId}`,
      { deletePostId: postId, deleteReplyId: replyId },
      'PATCH',
    );
    setBusy(false);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="text-xs font-semibold text-[#64748b] underline underline-offset-2 hover:text-[#b91c1c]"
    >
      {t('rmDelete')}
    </button>
  );
}

// ─── Co-moderadores da sala ──────────────────────────────────────────

export type RoomModeratorView = {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: string;
};

export function RoomModeratorsPanel({
  roomId,
  moderators,
}: {
  roomId: string;
  moderators: RoomModeratorView[];
}) {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('substitute');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function appoint(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { ok, data } = await postJson(`/api/hub-one/rooms/${roomId}/moderators`, {
      action: 'appoint',
      email,
      role,
    });
    setBusy(false);
    if (ok) {
      setEmail('');
      router.refresh();
    } else {
      const code = typeof data?.code === 'string' ? data.code : 'invalid';
      setError(t(ERR_KEY[code] ?? 'rmErrInvalid'));
    }
  }

  async function revoke(id: string) {
    setBusy(true);
    await postJson(`/api/hub-one/rooms/${roomId}/moderators`, {
      action: 'revoke',
      moderatorRowId: id,
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-[#0d213f]">{t('rmModeratorsTitle')}</div>
      {moderators.length > 0 && (
        <ul className="space-y-1.5">
          {moderators.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
              <span className="font-semibold text-[#0d213f]">{m.name}</span>
              <span className="rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-2 py-0.5 text-xs text-[#15803d]">
                {t(m.role === 'comoderator' ? 'rmRoleComoderator' : 'rmRoleSubstitute')}
              </span>
              <button
                type="button"
                onClick={() => revoke(m.id)}
                disabled={busy}
                className="text-xs font-semibold text-[#64748b] underline underline-offset-2 hover:text-[#b91c1c]"
              >
                {t('rmRevoke')}
              </button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={appoint} className="flex flex-wrap items-center gap-2">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          placeholder={t('rmAppointLabel')}
          className="min-w-0 flex-1 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        >
          <option value="substitute">{t('rmRoleSubstitute')}</option>
          <option value="comoderator">{t('rmRoleComoderator')}</option>
        </select>
        <Button type="submit" disabled={busy} variant="outline" className="btn-outline-light h-10">
          {t('rmAppoint')}
        </Button>
      </form>
      {error && <p className="text-sm font-semibold text-[#b91c1c]">{error}</p>}
    </div>
  );
}

// ─── Editar a sala (dono / casa) ─────────────────────────────────────

export function RoomEditForm({
  roomId,
  description,
  language,
  visibility,
}: {
  roomId: string;
  description: string;
  language: string;
  visibility: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [desc, setDesc] = useState(description);
  const [lang, setLang] = useState(language);
  const [vis, setVis] = useState(visibility);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await postJson(
      `/api/hub-one/rooms/${roomId}`,
      { description: desc, language: lang, visibility: vis },
      'PATCH',
    );
    setBusy(false);
    router.refresh();
  }

  const visLabel: Record<string, DictKey> = {
    public: 'rmVisPublic',
    unlisted: 'rmVisUnlisted',
    invite: 'rmVisInvite',
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="text-sm font-semibold text-[#0d213f]">{t('rmEditRoom')}</div>
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        maxLength={1000}
        rows={3}
        className="w-full rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
      />
      <div className="flex flex-wrap gap-2">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        >
          {ROOM_LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l === 'pt' ? 'Português' : l === 'en' ? 'English' : l === 'es' ? 'Español' : 'Français'}
            </option>
          ))}
        </select>
        <select
          value={vis}
          onChange={(e) => setVis(e.target.value)}
          className="rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        >
          {ROOM_VISIBILITIES.map((v) => (
            <option key={v} value={v}>
              {t(visLabel[v])}
            </option>
          ))}
        </select>
        <Button type="submit" disabled={busy} variant="outline" className="btn-outline-light h-10">
          {t('rmSave')}
        </Button>
      </div>
    </form>
  );
}

// ─── Poderes da casa sobre a sala ────────────────────────────────────

export function RoomHouseControls({
  roomId,
  roomName,
  status,
  listed,
}: {
  roomId: string;
  roomName: string;
  status: string;
  listed: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [newName, setNewName] = useState(roomName);

  async function run(action: string, extra?: Record<string, unknown>) {
    setBusy(true);
    await postJson(`/api/hub-one/admin/rooms/${roomId}`, { action, ...extra });
    setBusy(false);
    router.refresh();
  }

  const btn = 'btn-outline-light h-9 text-xs';
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-[#0d213f]">{t('rmHouseTitle')}</div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          maxLength={80}
          className="min-w-0 flex-1 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
          aria-label={t('rmHouseRename')}
        />
        <Button
          type="button"
          variant="outline"
          disabled={busy || status === 'archived'}
          onClick={() => run('rename', { newName })}
          className={btn}
        >
          {t('rmHouseRename')}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {listed ? (
          <Button type="button" variant="outline" disabled={busy} onClick={() => run('unlist')} className={btn}>
            {t('rmHouseUnlist')}
          </Button>
        ) : (
          <Button type="button" variant="outline" disabled={busy} onClick={() => run('relist')} className={btn}>
            {t('rmHouseRelist')}
          </Button>
        )}
        {status === 'active' && (
          <Button type="button" variant="outline" disabled={busy} onClick={() => run('suspend')} className={btn}>
            {t('rmHouseSuspend')}
          </Button>
        )}
        {status === 'suspended' && (
          <Button type="button" variant="outline" disabled={busy} onClick={() => run('reactivate')} className={btn}>
            {t('rmHouseReactivate')}
          </Button>
        )}
        {status !== 'archived' && (
          <Button type="button" variant="outline" disabled={busy} onClick={() => run('close')} className={btn}>
            {t('rmHouseClose')}
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Resolver denúncia de sala (fila da casa) ────────────────────────

export function ResolveRoomFlagButton({ flagId }: { flagId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onClick() {
    setBusy(true);
    await postJson(`/api/hub-one/rooms/flags/${flagId}/resolve`, {});
    setBusy(false);
    router.refresh();
  }

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={busy}
      onClick={onClick}
      className="btn-outline-light h-8 text-xs"
    >
      {t('rmResolve')}
    </Button>
  );
}

// ─── Nomes reservados (painel da casa) ───────────────────────────────

export type ReservedNameView = {
  id: string;
  value: string;
  kind: string;
  note: string | null;
  createdBy: string;
  active: boolean;
};

export function ReservedNamesManager({ initial }: { initial: ReservedNameView[] }) {
  const { t } = useLang();
  const router = useRouter();
  const [value, setValue] = useState('');
  const [kind, setKind] = useState('exact');
  const [busy, setBusy] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    setBusy(true);
    await postJson('/api/hub-one/admin/reserved-names', { op: 'add', value, kind });
    setBusy(false);
    setValue('');
    router.refresh();
  }

  async function remove(v: string) {
    setBusy(true);
    await postJson('/api/hub-one/admin/reserved-names', { op: 'remove', value: v });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-[#64748b]">{t('rmAdminReservedNote')}</p>
      <ul className="space-y-1.5">
        {initial.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
            <span className="font-mono font-semibold text-[#0d213f]">{r.value}</span>
            <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2 py-0.5 text-xs">
              {t(r.kind === 'word' ? 'rmAdminKindWord' : r.kind === 'phrase' ? 'rmAdminKindPhrase' : 'rmAdminKindExact')}
            </span>
            {!r.active && (
              <span className="rounded-full border border-[#fecaca] bg-[#fee2e2] px-2 py-0.5 text-xs text-[#b91c1c]">
                off
              </span>
            )}
            {r.active && (
              <button
                type="button"
                onClick={() => remove(r.value)}
                disabled={busy}
                className="text-xs font-semibold text-[#64748b] underline underline-offset-2 hover:text-[#b91c1c]"
              >
                {t('rmAdminRemove')}
              </button>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex flex-wrap items-center gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={80}
          placeholder={fill(t('rmFormName'), {})}
          className="min-w-0 flex-1 rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        />
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value)}
          className="rounded-xl border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]"
        >
          <option value="exact">{t('rmAdminKindExact')}</option>
          <option value="word">{t('rmAdminKindWord')}</option>
          <option value="phrase">{t('rmAdminKindPhrase')}</option>
        </select>
        <Button type="submit" disabled={busy} variant="outline" className="btn-outline-light h-10">
          {t('rmAdminAdd')}
        </Button>
      </form>
    </div>
  );
}
