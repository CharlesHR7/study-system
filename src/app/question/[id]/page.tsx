import React from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { Button } from '@/components/ui/button';

type Q = {
  qid: string;
  examCode?: string;
  topicCode?: string;
  topicTitle?: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  reference?: string;
  explanation?: string;
  source?: string;
  category?: string;
};

async function getBaseUrl() {
  const h = await headers();
  const host = h.get('host') || 'localhost:3000';

  // Em dev é http, em produção normalmente https
  const proto =
    process.env.NODE_ENV === 'development' ? 'http' : 'https';

  return `${proto}://${host}`;
}

async function getQuestion(id: string): Promise<Q | null> {
  const baseUrl = await getBaseUrl();

  // /api/question-by-id exige sessão + entitlement (auditoria A2): repassa
  // o cookie do visitante para a chamada server-side.
  const cookie = (await headers()).get('cookie') ?? '';

  const res = await fetch(
    `${baseUrl}/api/question-by-id?id=${encodeURIComponent(id)}`,
    { cache: 'no-store', headers: { cookie } }
  );

  if (!res.ok) return null;

  const data = await res.json().catch(() => null);
  return data?.ok ? (data.question as Q) : null;
}

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = decodeURIComponent((await params).id);
  const q = await getQuestion(id);

  if (!q) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-4">
            <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
              <Link href={ROUTES.appHome}>
                <ArrowLeft className="h-4 w-4" /> Back to the Lobby
              </Link>
            </Button>
          </div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">Questão não encontrada</h1>
          <p className="mt-2 text-slate-500">
            ID: <span className="font-mono">{id}</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 py-8">
      <div className="max-w-3xl mx-auto space-y-4">
        <div>
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.appHome}>
              <ArrowLeft className="h-4 w-4" /> Back to the Lobby
            </Link>
          </Button>
        </div>
        <div className="rounded-[20px] border border-[#d7dee8] bg-white p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
            <span className="font-mono">{q.qid}</span>
            {q.examCode ? <span>• {q.examCode}</span> : null}
            {q.topicCode ? <span>• {q.topicCode}</span> : null}
          </div>

          {q.topicTitle ? (
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{q.topicTitle}</div>
          ) : null}

          <h2 className="font-display text-lg font-bold tracking-tight text-[#0b1e3a]">{q.question}</h2>

          <div className="rounded-[20px] border border-emerald-200 bg-emerald-50 p-4 text-sm">
            <p className="font-semibold mb-1">Correct answer</p>
            <p>
              {q.correctAnswer}. {q.options[q.correctAnswer]}
            </p>
          </div>

          {q.explanation ? (
            <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4 text-sm">
              <p className="font-semibold mb-1">Explanation</p>
              <p>{q.explanation}</p>
            </div>
          ) : null}

          <div className="grid gap-2 text-xs text-slate-500 md:grid-cols-2">
            {q.reference ? (
              <p>
                <span className="font-semibold">Reference: </span>
                {q.reference}
              </p>
            ) : null}
            {q.source ? (
              <p>
                <span className="font-semibold">Source: </span>
                {q.source}
              </p>
            ) : null}
            {q.category ? (
              <p>
                <span className="font-semibold">Category: </span>
                {q.category}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
