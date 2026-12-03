'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';

type Release = {
  slug: string;
  title: string;
  recipients: number;
  firstSentAt: string;
};

function fill(s: string, vars: Record<string, string | number>): string {
  let out = s;
  for (const [name, value] of Object.entries(vars)) {
    out = out.split(`{${name}}`).join(String(value));
  }
  return out;
}

function ReleasesAdmin() {
  const { t } = useLang();
  const tr = (k: DictKey, vars?: Record<string, string | number>) =>
    vars ? fill(t(k), vars) : t(k);

  const [userCount, setUserCount] = useState(0);
  const [releases, setReleases] = useState<Release[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/releases');
      if (r.status === 401) { setSessionExpired(true); setForbidden(true); return; }
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) {
        setUserCount(j.userCount ?? 0);
        setReleases(j.releases ?? []);
        setPendingSql(!!j.pendingSql);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    if (!slug.trim() || !title.trim() || !body.trim()) {
      setMsg(tr('rlRequired'));
      return;
    }
    if (!window.confirm(tr('rlConfirm', { title: title.trim(), count: userCount }))) return;
    setBusy(true);
    try {
      const r = await fetch('/api/admin/releases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, title, body, target: target.trim() || undefined }),
      });
      if (r.status === 401) { setSessionExpired(true); setForbidden(true); return; }
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not send.'); return; }
      setMsg(tr('rlResult', { inserted: j.inserted ?? 0, existing: j.existing ?? 0, failed: j.failed ?? 0 }));
      setSlug('');
      setTitle('');
      setBody('');
      setTarget('');
      await load();
    } finally {
      setBusy(false);
    }
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">{sessionExpired ? tr('rlSessionExpired') : tr('rlForbidden')}</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/admin">
            <ArrowLeft className="h-4 w-4" /> {tr('rlBack')}
          </Link>
        </Button>
        <h1 className="mt-2 text-xl font-bold text-[#0d213f]">{tr('rlTitle')}</h1>
        <p className="text-sm text-[#64748b]">{tr('rlIntro')}</p>
        {!loading && !pendingSql && (
          <p className="mt-1 text-sm font-medium text-[#334155]">{tr('rlUsersNow', { count: userCount })}</p>
        )}
      </div>

      {pendingSql && (
        <div className="rounded-[18px] border border-[#f59e0b] bg-[#fffbeb] px-4 py-3 text-sm text-[#92400e]">
          {tr('rlPending')}
        </div>
      )}

      <form onSubmit={send} className="space-y-3 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{tr('rlSlug')}</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="hub-card-activity"
            className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            maxLength={64}
            required
          />
          <p className="mt-1 text-xs text-[#94a3b8]">{tr('rlSlugHelp')}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{tr('rlHeadline')}</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's new at Hangar 101"
            className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            maxLength={160}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{tr('rlBody')}</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="One or two short sentences: what changed for the user."
            className="mt-1 h-24 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            maxLength={600}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-[#0d213f]">{tr('rlTarget')}</label>
          <input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="/app/history"
            className="mt-1 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            maxLength={200}
          />
          <p className="mt-1 text-xs text-[#94a3b8]">{tr('rlTargetHelp')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={busy || pendingSql || loading}
            className="rounded-xl bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56] disabled:opacity-50"
          >
            {busy ? tr('rlSending') : tr('rlSend')}
          </button>
          {msg && <span className="text-sm text-[#64748b]">{msg}</span>}
        </div>
      </form>

      <div className="space-y-3">
        <div className="font-semibold text-[#0d213f]">{tr('rlHistoryTitle')}</div>
        {loading ? (
          <div className="text-sm text-[#64748b]">{tr('rlLoading')}</div>
        ) : releases.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            {tr('rlHistoryEmpty')}
          </div>
        ) : (
          releases.map((r) => (
            <div key={r.slug} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">{r.slug}</span>
                <span className="text-xs text-[#94a3b8]">
                  {new Date(r.firstSentAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  {' · '}{tr('rlRecipients', { count: r.recipients })}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#475569]">{r.title}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function ReleasesAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <ReleasesAdmin />
    </Suspense>
  );
}
