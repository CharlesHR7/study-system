'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

type Post = {
  id: string;
  title: string;
  body: string;
  deepDive: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  published: boolean;
  publishedAt: string | null;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
};

function NewsAdmin() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [deepDive, setDeepDive] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageCaption, setImageCaption] = useState('');
  const [published, setPublished] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/news');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) { setPosts(j.posts); setPendingSql(!!j.pendingSql); }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setBody('');
    setDeepDive('');
    setImageUrl('');
    setImageCaption('');
    setPublished(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const payload = { title, body, deepDive, imageUrl, imageCaption, published };
      const r = editingId
        ? await fetch('/api/admin/news', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: editingId, ...payload }) })
        : await fetch('/api/admin/news', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not save.'); return; }
      setMsg(editingId ? 'Post updated.' : 'Post created.');
      resetForm();
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(p: Post) {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/admin/news', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: p.id, published: !p.published }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not update.'); return; }
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function remove(p: Post) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setBusy(true); setMsg('');
    try {
      const r = await fetch(`/api/admin/news?id=${encodeURIComponent(p.id)}`, { method: 'DELETE' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not delete.'); return; }
      if (editingId === p.id) resetForm();
      await load();
    } finally {
      setBusy(false);
    }
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/admin">
            <ArrowLeft className="h-4 w-4" /> Back to Admin panel
          </Link>
        </Button>
        <h1 className="mt-2 text-xl font-bold text-[#0d213f]">Aviation News — posts</h1>
        <p className="text-sm text-[#64748b]">
          Dated news posts for the Aviation News section (newest first). Editorial content is always in
          English, whatever the reader&rsquo;s interface language. Drafts stay invisible until published.
        </p>
      </div>

      {pendingSql && (
        <div className="rounded-[18px] border border-[#f59e0b] bg-[#fffbeb] px-4 py-3 text-sm text-[#92400e]">
          Database setup pending: the NewsPost table does not exist yet. Run
          {' '}<code>editorial-prod.sql</code> in Neon (via Vercel → ameone → Storage → hangar101-db)
          and this page starts working — nothing else to change.
        </div>
      )}

      <form onSubmit={save} className="space-y-3 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <div className="font-semibold text-[#0d213f]">{editingId ? 'Edit post' : 'New post'}</div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Headline (in English)"
          className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={200}
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Story text (in English). Blank lines separate paragraphs."
          className="h-36 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={20000}
          required
        />
        <textarea
          value={deepDive}
          onChange={(e) => setDeepDive(e.target.value)}
          placeholder="Deep dive (optional, in English) — study section shown collapsed under the story. Blank lines separate paragraphs; lines starting with ## become headings."
          className="h-44 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={40000}
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL (optional) — e.g. /editorial/wright-first-flight-1903.jpg"
          className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={500}
        />
        <input
          value={imageCaption}
          onChange={(e) => setImageCaption(e.target.value)}
          placeholder="Image caption (optional) — description + photo credit"
          className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={1000}
        />
        <label className="flex items-center gap-2 text-sm text-[#334155]">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          Published (visible in Aviation News and on the lobby)
        </label>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={busy || pendingSql}
            className="rounded-xl bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56] disabled:opacity-50"
          >
            {editingId ? 'Save changes' : 'Create post'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-xl border border-[#d7dee8] px-4 py-2 text-sm text-[#334155]">
              Cancel edit
            </button>
          )}
          {msg && <span className="text-sm text-[#64748b]">{msg}</span>}
        </div>
      </form>

      <div className="space-y-3">
        {loading ? (
          <div className="text-sm text-[#64748b]">Loading…</div>
        ) : posts.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            No posts yet. The section is live and waiting for its first story.
          </div>
        ) : (
          posts.map((p) => (
            <div key={p.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${p.published ? 'bg-[#0b1e3a] text-white' : 'bg-[#eef1f5] text-[#64748b]'}`}>
                  {p.published ? 'PUBLISHED' : 'DRAFT'}
                </span>
                <span className="text-xs text-[#94a3b8]">
                  {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'not published yet'}
                  {' · by '}{p.authorEmail}
                </span>
              </div>
              <div className="mt-2 font-semibold text-[#0d213f]">{p.title}</div>
              <p className="mt-1 line-clamp-3 text-sm text-[#475569]">{p.body}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => { setEditingId(p.id); setTitle(p.title); setBody(p.body); setDeepDive(p.deepDive ?? ''); setImageUrl(p.imageUrl ?? ''); setImageCaption(p.imageCaption ?? ''); setPublished(p.published); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => togglePublish(p)}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  {p.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => remove(p)}
                  className="rounded-lg border border-[#fecaca] px-3 py-1.5 text-xs font-semibold text-[#b91c1c]"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-xs text-[#94a3b8]">
        Readers see published posts at <Link href={ROUTES.news} className="underline">Aviation News</Link>.
      </div>
    </div>
  );
}

export default function NewsAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <NewsAdmin />
    </Suspense>
  );
}
