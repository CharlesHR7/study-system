'use client';

import React, { useCallback, useState } from 'react';
import { CheckCircle2, Download, Send } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import type { HandbookId } from '@/lib/handbooks';
import { Button } from '@/components/ui/button';

// Formulário dos guias gratuitos: nome + email -> POST /api/handbook
// (com o id do guia) -> a resposta traz o URL de download daquele
// guia e o botão aparece. Sem conta, sem muro: a troca é o nome e o
// email pelo guia. Um formulário por cartão de guia na página
// /handbook; o Part-66 é o guia assumido quando a prop falta.

const DOWNLOAD_KEYS: Record<HandbookId, DictKey> = {
  part66: 'pbDownload',
  ame: 'hbTcDownload',
  ap: 'hbApDownload',
  mma: 'hbMmaDownload',
};

export default function HandbookForm({ handbook = 'part66' }: { handbook?: HandbookId }) {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (sending) return;
      setSending(true);
      setError(false);
      try {
        const res = await fetch('/api/handbook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, website, handbook }),
        });
        const data = await res.json();
        if (!data?.ok || !data?.downloadUrl) throw new Error('failed');
        setDownloadUrl(String(data.downloadUrl));
      } catch {
        setError(true);
      } finally {
        setSending(false);
      }
    },
    [name, email, website, sending, handbook],
  );

  if (downloadUrl) {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-sm font-medium text-[#0b1e3a]">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" /> {t('pbDone' as DictKey)}
        </p>
        <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
          <a href={downloadUrl} download>
            <span className="flex items-center gap-2">
              <Download className="h-4 w-4" /> {t(DOWNLOAD_KEYS[handbook])}
            </span>
          </a>
        </Button>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 text-sm text-[#0b1e3a] outline-none transition focus:border-amber-500';

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t('pbName' as DictKey)}
        autoComplete="name"
        required
        minLength={2}
        maxLength={80}
        className={inputCls}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t('pbEmail' as DictKey)}
        autoComplete="email"
        required
        maxLength={160}
        className={inputCls}
      />
      {/* Honeypot anti-bot: invisível para humanos. */}
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {t('pbError' as DictKey)}
        </p>
      )}
      <Button
        type="submit"
        disabled={sending}
        className="w-full rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400"
      >
        <span className="flex items-center gap-2">
          <Send className="h-4 w-4" /> {sending ? t('pbSending' as DictKey) : t('pbGet' as DictKey)}
        </span>
      </Button>
      <p className="text-xs leading-relaxed text-[#64748b]">{t('pbPrivacy' as DictKey)}</p>
    </form>
  );
}
