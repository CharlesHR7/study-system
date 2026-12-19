'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import {
  HISTORY_CATEGORY_LABEL,
  HISTORY_LINES,
  HISTORY_MANUFACTURER_SUGGESTIONS,
} from '@/lib/history';

type Entry = {
  id: string;
  year: number;
  category: string;
  title: string;
  body: string;
  fromManual: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  line: string | null;
  manufacturer: string | null;
  published: boolean;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
};

const CATEGORY_LABEL = HISTORY_CATEGORY_LABEL;

function HistoryAdmin() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('event');
  const [line, setLine] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [fromManual, setFromManual] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageCaption, setImageCaption] = useState('');
  const [published, setPublished] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/history');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) { setEntries(j.entries); setPendingSql(!!j.pendingSql); }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function resetForm() {
    setEditingId(null);
    setYear('');
    setCategory('event');
    setLine('');
    setManufacturer('');
    setTitle('');
    setBody('');
    setFromManual('');
    setImageUrl('');
    setImageCaption('');
    setPublished(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const payload = { year: Number(year), category, line: line || null, manufacturer, title, body, fromManual, imageUrl, imageCaption, published };
      const r = editingId
        ? await fetch('/api/admin/history', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: editingId, ...payload }) })
        : await fetch('/api/admin/history', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not save.'); return; }
      setMsg(editingId ? 'Entry updated.' : 'Entry created.');
      resetForm();
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(en: Entry) {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/admin/history', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: en.id, published: !en.published }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not update.'); return; }
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function remove(en: Entry) {
    if (!window.confirm(`Delete "${en.year} — ${en.title}"? This cannot be undone.`)) return;
    setBusy(true); setMsg('');
    try {
      const r = await fetch(`/api/admin/history?id=${encodeURIComponent(en.id)}`, { method: 'DELETE' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not delete.'); return; }
      if (editingId === en.id) resetForm();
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
        <h1 className="mt-2 text-xl font-bold text-[#0d213f]">History of Aviation — timeline entries</h1>
        <p className="text-sm text-[#64748b]">
          Manufacturers and aircraft in chronological order. Entries sort by year on the public
          timeline. Editorial content is always in English. Drafts stay invisible until published.
        </p>
      </div>

      {pendingSql && (
        <div className="rounded-[18px] border border-[#f59e0b] bg-[#fffbeb] px-4 py-3 text-sm text-[#92400e]">
          Database setup pending: run
          {' '}<code>editorial-prod.sql</code> (table) and <code>history-fase1-prod.sql</code> (line/manufacturer columns + classification of the existing entries) in Neon (via Vercel → ameone → Storage → hangar101-db)
          and this page starts working — nothing else to change.
        </div>
      )}

      <form onSubmit={save} className="space-y-3 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <div className="font-semibold text-[#0d213f]">{editingId ? 'Edit entry' : 'New entry'}</div>
        <div className="flex flex-wrap gap-3">
          <input
            value={year}
            onChange={(e) => setYear(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
            placeholder="Year (e.g. 1903)"
            inputMode="numeric"
            className="w-36 rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f]"
          >
            <option value="manufacturer">Manufacturer</option>
            <option value="aircraft">Aircraft</option>
            <option value="event">Milestone</option>
            <option value="airline">Airline</option>
          </select>
          <select
            value={line}
            onChange={(e) => setLine(e.target.value)}
            className="rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f]"
            aria-label="Development line"
          >
            <option value="">No line (prologue / standalone)</option>
            {HISTORY_LINES.map((l) => (
              <option key={l.slug} value={l.slug}>{l.label}</option>
            ))}
          </select>
          <input
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            placeholder="Manufacturer (optional)"
            list="history-manufacturer-suggestions"
            className="w-56 rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
            maxLength={120}
          />
          <datalist id="history-manufacturer-suggestions">
            {HISTORY_MANUFACTURER_SUGGESTIONS.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (in English)"
          className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={200}
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Entry text (in English). Blank lines separate paragraphs."
          className="h-32 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={20000}
          required
        />
        <textarea
          value={fromManual}
          onChange={(e) => setFromManual(e.target.value)}
          placeholder="From the manual (optional, in English) — study section from a public-domain historical manual. Lines starting with ## become subtitles; blank lines separate paragraphs. Only PD/officially cleared material; attribute the manual in the text."
          className="h-40 w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]"
          maxLength={40000}
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL (optional) — e.g. /editorial/santos-dumont-14bis-1906.jpg"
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
          Published (visible on the History of Aviation timeline)
        </label>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={busy || pendingSql}
            className="rounded-xl bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56] disabled:opacity-50"
          >
            {editingId ? 'Save changes' : 'Create entry'}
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
        ) : entries.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            No entries yet. The timeline is live and waiting for its first entry.
          </div>
        ) : (
          entries.map((en) => (
            <div key={en.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">{en.year}</span>
                <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold text-[#64748b]">
                  {CATEGORY_LABEL[en.category] ?? 'Milestone'}
                </span>
                {en.line && (
                  <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold text-[#64748b]">
                    {HISTORY_LINES.find((l) => l.slug === en.line)?.label ?? en.line}
                  </span>
                )}
                {en.manufacturer && (
                  <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold text-[#64748b]">
                    {en.manufacturer}
                  </span>
                )}
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${en.published ? 'bg-[#f59e0b] text-[#0b1e3a]' : 'bg-[#eef1f5] text-[#64748b]'}`}>
                  {en.published ? 'PUBLISHED' : 'DRAFT'}
                </span>
                <span className="text-xs text-[#94a3b8]">by {en.authorEmail}</span>
              </div>
              <div className="mt-2 font-semibold text-[#0d213f]">{en.title}</div>
              <p className="mt-1 line-clamp-3 text-sm text-[#475569]">{en.body}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => { setEditingId(en.id); setYear(String(en.year)); setCategory(en.category); setLine(en.line ?? ''); setManufacturer(en.manufacturer ?? ''); setTitle(en.title); setBody(en.body); setFromManual(en.fromManual ?? ''); setImageUrl(en.imageUrl ?? ''); setImageCaption(en.imageCaption ?? ''); setPublished(en.published); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => togglePublish(en)}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  {en.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => remove(en)}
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
        Readers see published entries at <Link href={ROUTES.history} className="underline">History of Aviation</Link>.
      </div>
    </div>
  );
}

export default function HistoryAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <HistoryAdmin />
    </Suspense>
  );
}
