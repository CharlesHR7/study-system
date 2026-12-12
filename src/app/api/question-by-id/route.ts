import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

import { getSessionUser, getUserAccess, canAccessModule, canAccessFamModule } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { scopeForRel } from '@/lib/questionScope';
import { flagScopeForRel, getEffectiveFlag, flagAllowsOpen } from '@/lib/moduleFlags';

type Normalized = {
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

const DATA_DIR = path.join(process.cwd(), 'data');

function normalizeKey(s: string) {
  return s.trim().toUpperCase();
}

async function listJsonFilesRecursive(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await listJsonFilesRecursive(full)));
    else if (e.isFile() && e.name.toLowerCase().endsWith('.json')) files.push(full);
  }
  return files;
}

// Suporta:
// - options como array + correctAnswer number (0-3 ou 1-4)
// - options como {A,B,C,D} + correctAnswer 'A'/'B'...
function normalizeQuestion(raw: any): Normalized | null {
  const qidRaw = raw.qid ?? raw.id;
  if (!qidRaw || (!raw.question && !raw.stem)) return null;

  // Formato atual do banco: stem + options [{id, text}] + correctOptionId
  if (raw.stem && Array.isArray(raw.options) && raw.options.length && typeof raw.options[0] === 'object') {
    const byId: Record<string, string> = {};
    for (const o of raw.options) {
      if (o && o.id && o.text) byId[String(o.id).toUpperCase()] = String(o.text);
    }
    if (!byId.A || !byId.B || !byId.C || !byId.D) return null;
    const ca = String(raw.correctOptionId ?? 'A').toUpperCase() as 'A' | 'B' | 'C' | 'D';
    return {
      qid: String(qidRaw),
      examCode: raw.examCode,
      topicCode: raw.tcTopicCode,
      topicTitle: raw.tcTopicTitle,
      question: raw.stem,
      options: { A: byId.A, B: byId.B, C: byId.C, D: byId.D },
      correctAnswer: ca,
      reference: Array.isArray(raw.references) ? raw.references.join('; ') : raw.reference,
      explanation: raw.explanation,
      source: raw.source,
      category: raw.category,
    };
  }

  // options as object
  if (raw.options && typeof raw.options === 'object' && !Array.isArray(raw.options)) {
    const opts = raw.options;
    const ca = (raw.correctAnswer ?? raw.correct_answer) as any;
    const letter = (ca ?? 'A') as 'A' | 'B' | 'C' | 'D';

    if (!opts.A || !opts.B || !opts.C || !opts.D) return null;

    return {
      qid: String(qidRaw),
      examCode: raw.examCode,
      topicCode: raw.topicCode,
      topicTitle: raw.topicTitle,
      question: raw.question,
      options: { A: opts.A, B: opts.B, C: opts.C, D: opts.D },
      correctAnswer: letter,
      reference: raw.reference,
      explanation: raw.explanation,
      source: raw.source,
      category: raw.category,
    };
  }

  // options as array
  if (Array.isArray(raw.options)) {
    const arr = raw.options as string[];
    if (arr.length < 4) return null;

    // correctAnswer pode ser 0-3 ou 1-4
    const idxRaw = raw.correctAnswer;
    let idx = Number(idxRaw);
    if (!Number.isFinite(idx)) idx = 0;
    if (idx >= 1 && idx <= 4) idx = idx - 1; // converte 1-4 para 0-3
    idx = Math.max(0, Math.min(3, idx));

    const letters = ['A', 'B', 'C', 'D'] as const;

    return {
      qid: String(qidRaw),
      examCode: raw.examCode,
      topicCode: raw.topicCode,
      topicTitle: raw.topicTitle,
      question: raw.question,
      options: { A: arr[0], B: arr[1], C: arr[2], D: arr[3] },
      correctAnswer: letters[idx],
      reference: raw.reference,
      explanation: raw.explanation,
      source: raw.source,
      category: raw.category,
    };
  }

  return null;
}

type IndexedQuestion = { q: Normalized; rel: string };

let cache: Map<string, IndexedQuestion> | null = null;
let builtAt = 0;

async function buildIndex() {
  const map = new Map<string, IndexedQuestion>();
  const files = await listJsonFilesRecursive(DATA_DIR);

  for (const file of files) {
    try {
      const rawText = await fs.readFile(file, 'utf-8');
      const parsed = JSON.parse(rawText);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      const rel = path.relative(DATA_DIR, file).split(path.sep).join('/');

      for (const it of items) {
        const norm = normalizeQuestion(it);
        if (!norm) continue;

        const key = normalizeKey(norm.qid);
        if (!map.has(key)) map.set(key, { q: norm, rel });
      }
    } catch {
      // ignore
    }
  }
  return map;
}

async function getIndex() {
  const TEN_MIN = 10 * 60 * 1000;
  const now = Date.now();
  if (!cache || now - builtAt > TEN_MIN) {
    cache = await buildIndex();
    builtAt = now;
  }
  return cache;
}

// Scope mapping lives in the pure lib (Mission 4 · F6): fam/<slug>/
// module-NN, AME licences, and now faa-*/anac-* — which used to fall
// through to null and 403 legitimate FAA/ANAC buyers.

export async function GET(req: Request) {
  // Pre-launch audit A2: this endpoint used to answer ANY id — correct
  // answer and explanation included — with no login at all. It now follows
  // the same session + entitlement rule as the study decks.
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ ok: false, error: 'Missing id' }, { status: 400 });
  }

  const key = normalizeKey(id);
  const index = await getIndex();
  const found = index.get(key);

  if (!found) {
    return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
  }

  const scope = scopeForRel(found.rel);
  const access = await getUserAccess(user);
  const famCourse = scope?.kind === 'fam' ? getFamCourse(scope.courseSlug) : null;
  const allowed = scope
    ? scope.kind === 'fam'
      ? famCourse
        ? canAccessFamModule(access, famCourse, scope.module)
        : access.hasOverride
      : canAccessModule(access, scope.moduleKey)
    : access.hasOverride;
  if (!allowed) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  // Flag do módulo (12/dez/2026, achado P1 da auditoria independente
  // do Agente 05): esta rota só verificava o entitlement e servia
  // questões — correctAnswer e explanation incluídos — de módulos
  // coming_soon a qualquer conta registada. As rotas /api/study/*
  // impõem a flag desde o merge 37d0ee9; aqui aplica-se a MESMA regra
  // (getEffectiveFlag + flagAllowsOpen): coming_soon abre só para
  // admins do site (preview), maintenance não abre para ninguém.
  // (licença, módulo) derivam do path indexado (flagScopeForRel);
  // módulo não derivável com segurança → só a flag da licença.
  // Escopo FAM fica intocado, como até aqui.
  if (scope?.kind === 'licence') {
    const flagScope = flagScopeForRel(found.rel);
    const flagLicense = flagScope?.license ?? scope.moduleKey.split('.')[0];
    const flag = getEffectiveFlag(flagLicense as any, flagScope?.module as any);
    if (!flagAllowsOpen(flag, access.isAdmin)) {
      return NextResponse.json(
        { ok: false, error: flag.status === 'maintenance' ? 'maintenance' : 'coming_soon' },
        { status: 403 },
      );
    }
  }

  return NextResponse.json({ ok: true, question: found.q });
}
