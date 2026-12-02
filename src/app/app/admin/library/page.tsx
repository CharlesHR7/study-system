'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { upload } from '@vercel/blob/client';

import { ROUTES } from '@/lib/routes';

type Doc = {
  id: string;
  title: string;
  publisher: string;
  category: string;
  editionLabel: string;
  docDate: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSizeBytes: number;
  sourceUrl: string;
  verifiedCurrentOn: string;
  sortOrder: number;
  published: boolean;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
};

const inputCls =
  'w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] px-3 py-2 text-[#0d213f] placeholder:text-[#94a3b8]';
const labelCls = 'block text-xs font-bold uppercase tracking-wide text-[#64748b]';

function fmtSize(bytes: number): string {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

/** URL http(s) apontando pra um PDF (.pdf no caminho, query string ok). */
function isPdfHttpUrl(s: string): boolean {
  try {
    const u = new URL(s);
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.pathname.toLowerCase().endsWith('.pdf');
  } catch {
    return false;
  }
}

function urlBasename(s: string): string {
  try {
    const parts = new URL(s).pathname.split('/').filter(Boolean);
    return parts.length ? decodeURIComponent(parts[parts.length - 1]) : '';
  } catch {
    return '';
  }
}

/** "92.5 MB", "850 KB", "1234567" (bytes) → bytes; vazio → 0; inválido → null. */
function parseSizeInput(s: string): number | null {
  const t = s.trim().replace(',', '.');
  if (!t) return 0;
  const m = t.match(/^(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?$/i);
  if (!m) return null;
  const mult = { b: 1, kb: 1024, mb: 1024 * 1024, gb: 1024 * 1024 * 1024 }[(m[2] || 'b').toLowerCase()] ?? 1;
  return Math.round(parseFloat(m[1]) * mult);
}

function toDateInput(iso: string | null | undefined): string {
  if (!iso) return '';
  return iso.slice(0, 10);
}

function LibraryAdmin() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [storageConfigured, setStorageConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [publisher, setPublisher] = useState('FAA');
  const [category, setCategory] = useState('');
  const [editionLabel, setEditionLabel] = useState('');
  const [docDate, setDocDate] = useState('');
  const [description, setDescription] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [verifiedCurrentOn, setVerifiedCurrentOn] = useState(() => new Date().toISOString().slice(0, 10));
  const [sortOrder, setSortOrder] = useState('0');
  const [published, setPublished] = useState(true);

  // Arquivo: ou já hospedado (edição sem troca), ou recém-escolhido.
  const [fileUrl, setFileUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSizeBytes, setFileSizeBytes] = useState(0);
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Link direto (decisão do dono, 2026-11-29): em vez de subir o PDF, a
  // entrada aponta pra URL oficial do documento na editora. Preenchido
  // (e sem arquivo novo escolhido), o upload é pulado por completo.
  const [directUrl, setDirectUrl] = useState('');
  const [sizeText, setSizeText] = useState('');

  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/library');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) {
        setDocs(j.docs);
        setPendingSql(!!j.pendingSql);
        setStorageConfigured(!!j.storageConfigured);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setPublisher('FAA');
    setCategory('');
    setEditionLabel('');
    setDocDate('');
    setDescription('');
    setSourceUrl('');
    setVerifiedCurrentOn(new Date().toISOString().slice(0, 10));
    setSortOrder('0');
    setPublished(true);
    setFileUrl('');
    setFileName('');
    setFileSizeBytes(0);
    setPickedFile(null);
    setDirectUrl('');
    setSizeText('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      let finalUrl = fileUrl;
      let finalName = fileName;
      let finalSize = fileSizeBytes;

      // Arquivo novo escolhido: sobe DIRETO pro Blob antes de salvar
      // os metadados (client upload — PDFs grandes não passam pela API).
      if (pickedFile) {
        if (!storageConfigured) {
          setMsg('File storage is not configured yet — uploads are disabled (see the notice above).');
          return;
        }
        setUploading(true);
        try {
          const blob = await upload(`library/${pickedFile.name}`, pickedFile, {
            access: 'public',
            handleUploadUrl: '/api/admin/library/upload-token',
            contentType: 'application/pdf',
          });
          finalUrl = blob.url;
          finalName = pickedFile.name;
          finalSize = pickedFile.size;
        } catch (err) {
          setMsg(err instanceof Error ? err.message : 'Upload failed.');
          return;
        } finally {
          setUploading(false);
        }
      }

      // Link direto preenchido (e nenhum arquivo novo escolhido): a
      // entrada aponta pra URL oficial — nenhum upload acontece.
      const direct = directUrl.trim();
      if (!pickedFile && direct) {
        if (!isPdfHttpUrl(direct)) {
          setMsg('The direct URL must be an http(s) link ending in .pdf.');
          return;
        }
        const parsedSize = parseSizeInput(sizeText);
        if (parsedSize === null) {
          setMsg('File size not understood — use e.g. "92.5 MB" or "850 KB", or leave it empty.');
          return;
        }
        finalUrl = direct;
        finalName = urlBasename(direct) || 'document.pdf';
        finalSize = parsedSize;
      }

      if (!finalUrl) {
        setMsg('Choose the PDF file first — or fill in the Direct PDF URL below.');
        return;
      }

      const payload = {
        title,
        publisher,
        category,
        editionLabel,
        docDate,
        description,
        sourceUrl,
        verifiedCurrentOn,
        sortOrder: Number(sortOrder) || 0,
        published,
        fileUrl: finalUrl,
        fileName: finalName,
        fileSizeBytes: finalSize,
      };
      const r = editingId
        ? await fetch('/api/admin/library', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: editingId, ...payload }) })
        : await fetch('/api/admin/library', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not save.'); return; }
      setMsg(editingId ? 'Document updated.' : 'Document added to the library.');
      resetForm();
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(d: Doc) {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/admin/library', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: d.id, published: !d.published }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not update.'); return; }
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function remove(d: Doc) {
    if (!window.confirm(`Delete "${d.title}"? The entry is removed — a hosted PDF is also deleted from storage; a direct link is simply dropped. This cannot be undone.`)) return;
    setBusy(true); setMsg('');
    try {
      const r = await fetch(`/api/admin/library?id=${encodeURIComponent(d.id)}`, { method: 'DELETE' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error || 'Could not delete.'); return; }
      if (editingId === d.id) resetForm();
      await load();
    } finally {
      setBusy(false);
    }
  }

  function startEdit(d: Doc) {
    setEditingId(d.id);
    setTitle(d.title);
    setPublisher(d.publisher);
    setCategory(d.category);
    setEditionLabel(d.editionLabel);
    setDocDate(toDateInput(d.docDate));
    setDescription(d.description);
    setSourceUrl(d.sourceUrl);
    setVerifiedCurrentOn(toDateInput(d.verifiedCurrentOn));
    setSortOrder(String(d.sortOrder));
    setPublished(d.published);
    if (d.fileUrl.includes('blob.vercel-storage.com')) {
      // Arquivo hospedado no Blob: mora nos campos de upload.
      setFileUrl(d.fileUrl);
      setFileName(d.fileName);
      setFileSizeBytes(d.fileSizeBytes);
      setDirectUrl('');
      setSizeText('');
    } else {
      // Entrada por link direto: a URL mora no campo próprio.
      setFileUrl('');
      setFileName('');
      setFileSizeBytes(0);
      setDirectUrl(d.fileUrl);
      setSizeText(d.fileSizeBytes > 0 ? fmtSize(d.fileSizeBytes) : '');
    }
    setPickedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        <h1 className="mt-2 text-xl font-bold text-[#0d213f]">Reference Library — documents</h1>
        <p className="text-sm text-[#64748b]">
          Public reference documents for download — hosted on the site, or linked straight
          from the official publisher. Always the most current
          edition — when a publisher releases a newer one, replace the file and update the
          edition label and the verified date.
        </p>
      </div>

      {pendingSql && (
        <div className="rounded-[18px] border border-[#f59e0b] bg-[#fffbeb] px-4 py-3 text-sm text-[#92400e]">
          Database setup pending: the ReferenceDoc table does not exist yet. Run
          {' '}<code>library-prod.sql</code> in Neon (via Vercel → ameone → Storage → hangar101-db)
          and this page starts working — nothing else to change.
        </div>
      )}

      {!storageConfigured && (
        <div className="rounded-[18px] border border-[#f59e0b] bg-[#fffbeb] px-4 py-3 text-sm text-[#92400e]">
          <strong>File storage is not configured.</strong> PDF uploads stay disabled until the
          project has a Blob store: in Vercel, open the <em>ameone</em> project → Storage →
          Create → Blob, and connect it — that sets <code>BLOB_READ_WRITE_TOKEN</code> for the
          app. Entries already saved keep working; only new uploads wait. Direct-URL
          entries (below) do not need storage and keep working either way.
        </div>
      )}

      <form onSubmit={save} className="space-y-3 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <div className="font-semibold text-[#0d213f]">{editingId ? 'Edit document' : 'New document'}</div>

        <div className="rounded-[14px] border border-[#f59e0b] bg-[#fffbeb] px-3 py-2 text-[13px] leading-relaxed text-[#92400e]">
          <strong>Copyright rule:</strong> only public-domain or officially free-to-redistribute
          documents (e.g. US federal government works such as FAA handbooks and advisory
          circulars), always the current version. If in doubt, do not add it. The official
          source URL is required for every entry.
        </div>

        <div>
          <label className={labelCls}>Title (original language)</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Aviation Maintenance Technician Handbook — General"
            className={inputCls}
            maxLength={300}
            required
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Publisher / regulator</label>
            <input
              value={publisher}
              onChange={(e) => setPublisher(e.target.value)}
              placeholder="FAA"
              className={inputCls}
              maxLength={120}
              required
            />
          </div>
          <div>
            <label className={labelCls}>Category (optional)</label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Handbooks · Advisory Circulars…"
              className={inputCls}
              maxLength={120}
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Edition / version label</label>
            <input
              value={editionLabel}
              onChange={(e) => setEditionLabel(e.target.value)}
              placeholder="FAA-H-8083-30B · 2023 edition"
              className={inputCls}
              maxLength={120}
              required
            />
          </div>
          <div>
            <label className={labelCls}>Document date</label>
            <input
              type="date"
              value={docDate}
              onChange={(e) => setDocDate(e.target.value)}
              className={inputCls}
              required
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Short description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What this document is and who it is for."
            className={`${inputCls} h-20`}
            maxLength={2000}
          />
        </div>
        <div>
          <label className={labelCls}>Official source URL (required)</label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://www.faa.gov/…"
            className={inputCls}
            maxLength={1000}
            required
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelCls}>Current edition verified on</label>
            <input
              type="date"
              value={verifiedCurrentOn}
              onChange={(e) => setVerifiedCurrentOn(e.target.value)}
              className={inputCls}
              required
            />
          </div>
          <div>
            <label className={labelCls}>Sort order</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={inputCls}
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm text-[#334155]">
              <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
              Published (visible in the Library)
            </label>
          </div>
        </div>
        <div>
          <label className={labelCls}>PDF file — upload</label>
          {fileName && !pickedFile && (
            <div className="mb-1 text-sm text-[#475569]">
              Current file: <span className="font-semibold text-[#0d213f]">{fileName}</span>
              {fileSizeBytes > 0 && <> · {fmtSize(fileSizeBytes)}</>} — pick a new file only to replace it.
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            disabled={!storageConfigured}
            onChange={(e) => setPickedFile(e.target.files?.[0] ?? null)}
            className="block w-full text-sm text-[#334155] file:mr-3 file:rounded-lg file:border file:border-[#d7dee8] file:bg-[#f7f8fa] file:px-3 file:py-1.5 file:text-sm file:font-semibold disabled:opacity-50"
          />
          {pickedFile && (
            <div className="mt-1 text-sm text-[#475569]">
              New file: <span className="font-semibold text-[#0d213f]">{pickedFile.name}</span> · {fmtSize(pickedFile.size)} — uploaded when you save.
            </div>
          )}
        </div>
        <div>
          <label className={labelCls}>Direct PDF URL (optional — skips the upload)</label>
          <input
            type="url"
            value={directUrl}
            onChange={(e) => setDirectUrl(e.target.value)}
            placeholder="https://www.faa.gov/…/handbook.pdf"
            className={inputCls}
            maxLength={1000}
          />
          <div className="mt-1 text-[13px] text-[#64748b]">
            Filled in, no file is uploaded: the entry&apos;s Download button points straight at
            this official PDF. Leave it empty to use the upload above.
          </div>
        </div>
        <div>
          <label className={labelCls}>File size for the direct link (optional)</label>
          <input
            value={sizeText}
            onChange={(e) => setSizeText(e.target.value)}
            placeholder="e.g. 92.5 MB — leave empty if unknown (the card just hides the size)"
            className={inputCls}
            maxLength={30}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={busy || pendingSql}
            className="rounded-xl bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56] disabled:opacity-50"
          >
            {uploading ? 'Uploading PDF…' : editingId ? 'Save changes' : 'Add document'}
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
        ) : docs.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            No documents yet. The shelves are empty — add the first one above.
          </div>
        ) : (
          docs.map((d) => (
            <div key={d.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${d.published ? 'bg-[#0b1e3a] text-white' : 'bg-[#eef1f5] text-[#64748b]'}`}>
                  {d.published ? 'PUBLISHED' : 'DRAFT'}
                </span>
                <span className="text-xs text-[#94a3b8]">
                  {d.publisher}
                  {d.category ? ` · ${d.category}` : ''}
                  {' · by '}{d.authorEmail}
                </span>
              </div>
              <div className="mt-2 font-semibold text-[#0d213f]">{d.title}</div>
              <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                {d.editionLabel}
                {fmtSize(d.fileSizeBytes) ? ` · ${fmtSize(d.fileSizeBytes)}` : ''}
                {' · '}{d.fileName}
              </div>
              {d.description && <p className="mt-1 line-clamp-2 text-sm text-[#475569]">{d.description}</p>}
              <div className="mt-1 text-xs text-[#94a3b8]">
                Source: <a href={d.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{d.sourceUrl}</a>
                {' · '}verified current on {toDateInput(d.verifiedCurrentOn)}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={d.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => startEdit(d)}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => togglePublish(d)}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#0d213f]"
                >
                  {d.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => remove(d)}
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
        Readers see published documents at <Link href={ROUTES.library} className="underline">Library &amp; Support</Link>.
      </div>
    </div>
  );
}

export default function LibraryAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <LibraryAdmin />
    </Suspense>
  );
}
