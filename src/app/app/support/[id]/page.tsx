'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Send } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';

// Vista de um caso pelo cliente (22/dez/2026): a conversa inteira —
// a mensagem original dele e as respostas dos dois lados — com
// caixa de resposta. Responder faz o caso voltar a "novo" do lado
// da casa e dispara o alerta ao dono (na rota).

type CaseData = {
  id: string;
  ref: string;
  createdAt: string;
  status: 'NEW' | 'ANSWERED' | 'CLOSED';
  category: string;
  questionId: string | null;
  message: string;
};

type CaseMessage = {
  id: string;
  author: 'customer' | 'admin';
  body: string;
  createdAt: string;
};

const CATEGORY_KEY: Record<string, DictKey> = {
  suporte: 'scCatSuporte',
  pagamento: 'scCatPagamento',
  conteudo: 'scCatConteudo',
  sugestao: 'scCatSugestao',
  reclamacao: 'scCatReclamacao',
  outro: 'scCatOutro',
};

const STATUS_KEY: Record<string, DictKey> = {
  NEW: 'scStatusNew',
  ANSWERED: 'scStatusAnswered',
  CLOSED: 'scStatusClosed',
};

function CaseView() {
  const { t, lang } = useLang();
  const params = useParams();
  const id = String(params?.id ?? '');

  const [kase, setKase] = useState<CaseData | null>(null);
  const [messages, setMessages] = useState<CaseMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/feedback/${encodeURIComponent(id)}`);
      if (r.status === 404 || r.status === 403) {
        setMissing(true);
        return;
      }
      const j = await r.json();
      if (j.ok) {
        setKase(j.case);
        setMessages(j.messages ?? []);
      } else {
        setMissing(true);
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-FR' : 'en-US',
      { dateStyle: 'medium', timeStyle: 'short' },
    );

  async function sendReply(e: React.FormEvent) {
    e.preventDefault();
    const text = reply.trim();
    if (!text || busy) return;
    setBusy(true);
    setError('');
    try {
      const r = await fetch(`/api/feedback/${encodeURIComponent(id)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j?.ok) throw new Error(j?.error ?? 'Could not send.');
      setReply('');
      if (Array.isArray(j.messages)) setMessages(j.messages);
      setKase((k) => (k ? { ...k, status: 'NEW' } : k));
    } catch (err: any) {
      setError(err?.message ?? 'Could not send.');
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="p-6 text-[#64748b]">…</div>;
  if (missing || !kase) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/support">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">{t('scMyCases')}</span>
          </Link>
        </Button>
        <p className="mt-6 text-sm text-[#64748b]">—</p>
      </div>
    );
  }

  const bubble = (author: 'customer' | 'admin', body: string, iso: string, key: string) => (
    <div
      key={key}
      className={`rounded-[20px] border px-5 py-4 shadow-sm ${
        author === 'admin'
          ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
          : 'border-[#d7dee8] bg-white text-[#334155]'
      }`}
    >
      <div className={`text-xs font-bold ${author === 'admin' ? 'text-amber-400' : 'text-[#64748b]'}`}>
        {author === 'admin' ? t('scTeam') : t('scYou')} · {fmt(iso)}
      </div>
      <p className="mt-1.5 whitespace-pre-wrap text-sm">{body}</p>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/support">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">{t('scMyCases')}</span>
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm font-bold text-[#0b1e3a]">{kase.ref}</span>
        <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">
          {t(CATEGORY_KEY[kase.category] ?? 'scCatOutro')}
        </span>
        <span className="rounded-full bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
          {t(STATUS_KEY[kase.status] ?? 'scStatusNew')}
        </span>
        {kase.questionId && (
          <span className="text-xs text-[#64748b]">
            · Question: <span className="font-mono">{kase.questionId}</span>
          </span>
        )}
      </div>

      <div className="space-y-3">
        {bubble('customer', kase.message, kase.createdAt, 'original')}
        {messages.map((m) => bubble(m.author, m.body, m.createdAt, m.id))}
      </div>

      {kase.status === 'CLOSED' && (
        <p className="text-sm text-[#64748b]">{t('scClosedNote')}</p>
      )}

      <form onSubmit={sendReply} className="space-y-2">
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder={t('scReplyPh')}
          rows={3}
          maxLength={10000}
          className="w-full rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={busy || !reply.trim()}
          className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          {busy ? t('scSending') : t('scReplySend')}
        </button>
      </form>

      <p className="text-xs text-[#94a3b8]">
        <Link href={ROUTES.appHome} className="underline underline-offset-2">
          {t('libBack')}
        </Link>
      </p>
    </div>
  );
}

export default function SupportCasePage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">…</div>}>
      <CaseView />
    </Suspense>
  );
}
