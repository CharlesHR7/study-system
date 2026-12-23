'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

type Tab = 'question' | 'exam' | 'general';

const TAB_TYPE: Record<Tab, string> = {
  question: 'QUESTION_REPORT',
  exam: 'EXAM_REPORT',
  general: 'GENERAL',
};

// Categoria da caixa de suporte por natureza do separador — o
// report junto a uma questão nasce 'conteudo' pré-seleccionado;
// quem envia pode sempre mudar antes de enviar.
const TAB_CATEGORY: Record<Tab, string> = {
  question: 'conteudo',
  exam: 'outro',
  general: 'suporte',
};

const CASE_CATEGORIES = [
  'suporte',
  'pagamento',
  'conteudo',
  'sugestao',
  'reclamacao',
  'outro',
] as const;

const CATEGORY_LABEL_KEY = {
  suporte: 'scCatSuporte',
  pagamento: 'scCatPagamento',
  conteudo: 'scCatConteudo',
  sugestao: 'scCatSugestao',
  reclamacao: 'scCatReclamacao',
  outro: 'scCatOutro',
} as const;

function FeedbackForm() {
  const { t, lang } = useLang();
  const params = useSearchParams();
  const initialTab = (params.get('type') as Tab) || 'general';
  const [tab, setTabState] = useState<Tab>(
    ['question', 'exam', 'general'].includes(initialTab) ? initialTab : 'general',
  );
  const [category, setCategory] = useState<string>(TAB_CATEGORY[initialTab] ?? 'suporte');
  const [categoryTouched, setCategoryTouched] = useState(false);

  function setTab(next: Tab) {
    setTabState(next);
    if (!categoryTouched) setCategory(TAB_CATEGORY[next]);
  }
  const [questionId, setQuestionId] = useState(params.get('qid') ?? '');
  const [licence, setLicence] = useState('M');
  const [examDate, setExamDate] = useState('');
  const [passed, setPassed] = useState('');
  const [score, setScore] = useState('');
  const [topicsSeen, setTopicsSeen] = useState('');
  const [missingTopics, setMissingTopics] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [sentId, setSentId] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: TAB_TYPE[tab],
          category,
          lang,
          questionId: tab === 'question' ? questionId : undefined,
          licence: tab === 'exam' ? licence : undefined,
          examDate: tab === 'exam' ? examDate : undefined,
          passed: tab === 'exam' && passed !== '' ? passed === 'yes' : undefined,
          score: tab === 'exam' ? score : undefined,
          topicsSeen: tab === 'exam' ? topicsSeen : undefined,
          missingTopics: tab === 'exam' ? missingTopics : undefined,
          message,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j?.ok) throw new Error(j?.error ?? 'Could not send. Try again.');
      setSentRef(typeof j?.ref === 'string' ? j.ref : '');
      setSentId(typeof j?.id === 'string' ? j.id : '');
      setSent(true);
    } catch (err: any) {
      setError(err?.message ?? 'Could not send. Try again.');
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="max-w-xl mx-auto p-6">
        <div className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-6 space-y-3">
          <h1 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('fbThanksTitle')}</h1>
          <p className="text-sm text-[#64748b]">
            {t('fbThanksBody')}
          </p>
          {sentRef && (
            <p className="text-sm font-semibold text-[#0b1e3a]">
              {t('scSentRef').replace('{ref}', sentRef)}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {sentId && (
              <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={`/app/support/${sentId}`}>{t('scViewCase')}</Link>
              </Button>
            )}
            <Button asChild variant="outline" className="btn-outline-light">
              <Link href={ROUTES.appHome}>
                <ArrowLeft className="h-4 w-4" />
                {t('libBack')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-xl bg-[#f7f8fa] border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30';
  const labelCls = 'block text-xs font-semibold uppercase tracking-wide opacity-70 mb-1';

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="mb-4">
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">{t('libBack')}</span>
          </Link>
        </Button>
      </div>

      <div className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-6 space-y-5">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Hangar 101</div>
        <h1 className="mt-1.5 font-display text-2xl font-black tracking-tight text-[#0b1e3a]">{t('fbTitle')}</h1>
        <p className="mt-1 text-sm text-[#64748b]">
          {t('fbSubtitle')}
        </p>
      </div>

      <div className="flex gap-2">
        {(
          [
            ['question', t('fbTabQuestion')],
            ['exam', t('fbTabExam')],
            ['general', t('fbTabGeneral')],
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3 py-2 rounded-full text-xs font-semibold border ${
              tab === t
                ? 'bg-[#0b1e3a] text-white border-[#0b1e3a]'
                : 'bg-[#f7f8fa] text-[#0b1e3a] border-[#d7dee8]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={labelCls}>{t('scCatLabel')}</label>
          <select
            className={inputCls}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCategoryTouched(true);
            }}
          >
            {CASE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t(CATEGORY_LABEL_KEY[c])}
              </option>
            ))}
          </select>
        </div>

        {tab === 'question' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide opacity-70 mb-1">
              {t('fbQuestionId')}
            </label>
            <input
              className={inputCls}
              value={questionId}
              onChange={(e) => setQuestionId(e.target.value)}
              placeholder="e.g. PP-420-001"
            />
          </div>
        )}

        {tab === 'exam' && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>{t('fbLicence')}</label>
                <select
                  className={inputCls}
                  value={licence}
                  onChange={(e) => setLicence(e.target.value)}
                >
                  <option value="M">M</option>
                  <option value="E">E</option>
                  <option value="S">S</option>
                  <option value="Balloons">Balloons</option>
                  <option value="REGS">REGS</option>
                  <option value="BREGS">BREGS</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>{t('fbExamDate')}</label>
                <input
                  type="date"
                  className={inputCls}
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </div>
              <div>
                <label className={labelCls}>{t('fbPassed')}</label>
                <select
                  className={inputCls}
                  value={passed}
                  onChange={(e) => setPassed(e.target.value)}
                >
                  <option value="">{t('fbSelect')}</option>
                  <option value="yes">{t('fbYes')}</option>
                  <option value="no">{t('fbNo')}</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>{t('fbScore')}</label>
                <input
                  className={inputCls}
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  placeholder="e.g. 78%"
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>{t('fbTopicsSeen')}</label>
              <textarea
                className={inputCls}
                rows={3}
                value={topicsSeen}
                onChange={(e) => setTopicsSeen(e.target.value)}
                placeholder={t('fbTopicsSeenPh')}
              />
            </div>
            <div>
              <label className={labelCls}>
                {t('fbMissing')}
              </label>
              <textarea
                className={inputCls}
                rows={3}
                value={missingTopics}
                onChange={(e) => setMissingTopics(e.target.value)}
                placeholder={t('fbMissingPh')}
              />
            </div>
          </>
        )}

        <div>
          <label className={labelCls}>
            {tab === 'question'
              ? t('fbMsgQuestion')
              : tab === 'exam'
                ? t('fbMsgExam')
                : t('fbMsgGeneral')}
          </label>
          <textarea
            className={inputCls}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('fbMsgPh')}
            required={tab !== 'exam'}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="px-5 py-2.5 rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400 text-sm disabled:opacity-50"
        >
          {busy ? t('fbSending') : t('fbSend')}
        </button>
      </form>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">Loading…</div>}>
      <FeedbackForm />
    </Suspense>
  );
}
