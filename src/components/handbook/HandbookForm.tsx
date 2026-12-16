'use client';

import React, { useCallback, useState } from 'react';
import { CheckCircle2, Download, Send } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

// Formulário do Handbook Part-66: nome + email -> POST /api/handbook
// -> a resposta traz o URL de download e o botão aparece. Sem conta,
// sem muro: a troca é o nome e o email pelo guia.

export default function HandbookForm() {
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
          body: JSON.stringify({ name, email, website }),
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
    [name, email, website, sending],
  );

  if (downloadUrl) {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-sm font-medium text-[#0d213f]">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" /> {t('pbDone' as DictKey)}
        </p>
        <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
          <a href={downloadUrl} download>
            <span className="flex items-center gap-2">
              <Download className="h-4 w-4" /> {t('pbDownload' as DictKey)}
            </span>
          </a>
        </Button>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 text-sm text-[#0d213f] outline-none transition focus:border-[#f59e0b]';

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
        className="w-full rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]"
      >
        <span className="flex items-center gap-2">
          <Send className="h-4 w-4" /> {sending ? t('pbSending' as DictKey) : t('pbGet' as DictKey)}
        </span>
      </Button>
      <p className="text-xs leading-relaxed text-[#64748b]">{t('pbPrivacy' as DictKey)}</p>
    </form>
  );
}
