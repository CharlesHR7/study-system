// src/lib/studySheets/pathServer.ts
//
// Montagem do caminho das casas no servidor (20/dez/2026): itens e
// volumes serializáveis para os componentes do caminho, com a rota
// e o cadeado já resolvidos pelo contexto (público = só a amostra
// grátis abre; na app = passe da licença/pack, e a rota da folha
// volta a conferir o acesso no servidor).

import {
  isFreeSheet,
  sheetLicences,
  studySheetMeta,
  type SheetLicence,
} from './data';
import { STUDY_SHEETS, getStudySheet, sheetsForLicence } from './data.server';
import {
  EXAM_CUT,
  getVolume,
  volumeBankTotal,
  volumesForLicence,
  type SheetVolume,
} from './volumes';
import { bundleProduct, getFamily } from '@/lib/families';
import type { PathItem, PathVolume } from '@/components/study-sheets/path-ui';
import type { ShelfPricing } from '@/components/study-sheets/HouseShelf';
import type { QuizQuestion } from '@/components/study-sheets/SheetQuiz';

export type PathAccess = SheetLicence[] | 'all';

function toItem(
  sheetId: string,
  base: string,
  canOpen: (sheetId: string, licences: SheetLicence[], free: boolean) => boolean,
  lockedHref: string,
): PathItem | null {
  const sheet = getStudySheet(sheetId);
  if (!sheet) return null;
  const licences = sheetLicences(sheetId);
  const free = isFreeSheet(sheetId);
  const open = canOpen(sheetId, licences, free);
  const slug = studySheetMeta(sheetId)?.slug ?? sheetId.toLowerCase();
  return {
    id: sheet.id,
    slug,
    title: sheet.title,
    en: sheet.en,
    world: sheet.world,
    licences,
    free,
    artFile: sheet.artFile,
    bankTotal: sheet.bankTotal,
    bankLinks: sheet.bankLinks,
    href: open ? `${base}/${slug}` : lockedHref.replace(':slug', slug),
    locked: !open,
  };
}

/** Itens de uma casa, na ordem do registo. */
export function pathItemsForLicence(
  licence: SheetLicence,
  base: string,
  canOpen: (sheetId: string, licences: SheetLicence[], free: boolean) => boolean,
  lockedHref: string,
): PathItem[] {
  return sheetsForLicence(licence)
    .map((s) => toItem(s.id, base, canOpen, lockedHref))
    .filter((x): x is PathItem => !!x);
}

/** Todos os itens (entrada das casas na app). */
export function pathItemsAll(
  base: string,
  canOpen: (sheetId: string, licences: SheetLicence[], free: boolean) => boolean,
  lockedHref: string,
): PathItem[] {
  return STUDY_SHEETS.map((s) => toItem(s.id, base, canOpen, lockedHref)).filter(
    (x): x is PathItem => !!x,
  );
}

export function pathVolumesForLicence(licence: SheetLicence, items: PathItem[]): PathVolume[] {
  const byId = new Map(items.map((i) => [i.id, i]));
  return volumesForLicence(licence).map((vol) => ({
    id: vol.id,
    programme: vol.programme,
    title: vol.title,
    blurb: vol.blurb,
    sections: vol.sections.map((sec) => ({
      id: sec.id,
      title: sec.title,
      items: sec.sheetIds.map((id) => byId.get(id)).filter((x): x is PathItem => !!x),
    })),
    items: vol.sheetIds.map((id) => byId.get(id)).filter((x): x is PathItem => !!x),
    bankTotal: volumeBankTotal(vol),
  }));
}

export function pathVolume(
  licence: SheetLicence,
  volumeId: string,
  items: PathItem[],
): PathVolume | undefined {
  return pathVolumesForLicence(licence, items).find((v) => v.id === volumeId);
}

/** Preços da prateleira: só o passe/bundle da família — os packs
 *  avulsos de folhas SAÍRAM DE VENDA a 21/dez/2026 (decisão do dono:
 *  as folhas vivem dentro do passe da licença). */
export function shelfPricing(licence: SheetLicence): ShelfPricing {
  const family = getFamily(licence);
  const bundle = bundleProduct(family);
  const founding = new Date() <= new Date('2027-05-31T23:59:59');
  let bundlePriceLine: string | undefined;
  if (bundle?.oneTime) {
    const oneTime = founding
      ? bundle.oneTime.founding
      : (bundle.oneTime.regular ?? bundle.oneTime.founding);
    const monthly = bundle.monthly
      ? founding
        ? bundle.monthly.founding
        : (bundle.monthly.regular ?? bundle.monthly.founding)
      : undefined;
    bundlePriceLine = monthly ? `${oneTime} · ${monthly}/mês` : oneTime;
  }
  return {
    bundleName: bundle ? family.name : undefined,
    bundlePriceLine,
    bundleHref: '/pricing',
  };
}

/**
 * Questões do quiz das folhas: a fixação (6 por folha) das folhas
 * ACESSÍVEIS do âmbito (casa inteira ou um volume). No modo exame
 * da casa inteira, o conjunto é limitado às primeiras 60 questões
 * na ordem do registo — um simulado de tamanho honesto, rotulado
 * com a contagem real na tela de regras do hub/volume.
 */
export function quizQuestions(opts: {
  licence: SheetLicence;
  volumeId?: string;
  mode: 'practice' | 'exam';
  base: string;
  canOpen: (sheetId: string, licences: SheetLicence[], free: boolean) => boolean;
}): { questions: QuizQuestion[]; volume?: SheetVolume } {
  const { licence, volumeId, mode, base, canOpen } = opts;
  const volume = volumeId ? getVolume(licence, volumeId) : undefined;
  let sheets = sheetsForLicence(licence);
  if (volume) {
    const inVolume = new Set(volume.sheetIds);
    sheets = sheets.filter((s) => inVolume.has(s.id));
  }
  sheets = sheets.filter((s) => canOpen(s.id, sheetLicences(s.id), isFreeSheet(s.id)));
  let questions: QuizQuestion[] = [];
  for (const sheet of sheets) {
    const slug = studySheetMeta(sheet.id)?.slug ?? sheet.id.toLowerCase();
    for (const f of sheet.fixation) {
      const trap =
        f.trap !== undefined && f.trap !== null ? sheet.traps[f.trap] : undefined;
      questions.push({
        sheetId: sheet.id,
        sheetTitle: sheet.title,
        sheetHref: `${base}/${slug}`,
        q: f.q,
        options: f.options,
        answer: f.answer,
        why: f.why,
        trapTitle: trap?.title,
        trapText: trap?.text,
        cardCount: sheet.cards.length,
      });
    }
  }
  if (mode === 'exam' && !volume && questions.length > 60) {
    questions = questions.slice(0, 60);
  }
  return { questions, volume };
}

export function examCut(licence: SheetLicence): { pct: number; official: boolean } {
  return EXAM_CUT[licence];
}

export function isSheetLicence(v: string): v is SheetLicence {
  return v === 'ame' || v === 'faa' || v === 'anac' || v === 'easa';
}

/** Acesso público: sem passe nada abre (desde 21/dez/2026 não há
 * folhas grátis — isFreeSheet é sempre falso; a função fica porque
 * o caminho inteiro pergunta). */
export const publicCanOpen = (_sheetId: string, _licences: SheetLicence[], free: boolean) => free;

/** Acesso na app: folha a folha, pelo conjunto aberto do utilizador
 *  (openSheetIdsForUser — passe da licença com granularidade, pack
 *  avulso comprado, ou passe pré-corte com a família inteira). */
export function appCanOpen(openSheets: Set<string> | 'all' | null) {
  return (sheetId: string, _licences: SheetLicence[], free: boolean) =>
    free || openSheets === 'all' || (openSheets ?? new Set<string>()).has(sheetId);
}
