/* =====================================================================
   Audited signatures — CRIT-3 full fix (P0 Block 3, 4 Dec 2026).

   A task counts as SIGNED only when an AuditEvent with action
   'TASKS_SIGNED' covers it. That event is written by
   POST /api/sign/confirm inside the transaction that marks the
   TaskSignatureRequest used, and its metaJson is the request's
   payloadJson: JSON.stringify({ tasks: [...] }).

   Two payload generations exist:
   - NEW items carry a stable taskId: { taskId, ata, title, taskText }.
   - LEGACY items are positional only: { rowIndex, ata?, title?,
     taskText } — there is NO trustworthy way to map a bare rowIndex
     onto the current task universe (the list has been rebuilt since),
     so legacy items are IGNORED for derivation. They are never
     promoted into audited signatures: that would launder the exact
     weakness CRIT-3 closes.

   This module is pure (no Prisma, no Next) so it is node-testable —
   see scripts/test-crit3-sign-flow.mjs.
   ===================================================================== */

import type { LogbookTaskGroup } from './logbookTasks';

export type AuditedSignature = {
  signatoryId: string;
  /** ISO timestamp of the TASKS_SIGNED AuditEvent. */
  signedAt: string;
};

export type SignRequestTaskItem = {
  taskId: string;
  ata: string;
  title: string;
  taskText: string;
};

/** The fields of an AuditEvent this module needs (structural, so both
    Prisma rows and test fixtures fit). */
export type TasksSignedEventLike = {
  metaJson?: string | null;
  actorId?: string | null;
  createdAt?: string | Date | null;
};

function toIso(value: string | Date | null | undefined): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string' && value) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
    return value;
  }
  return '';
}

/** Task IDs covered by ONE TASKS_SIGNED payload. Legacy positional
    items (no taskId) contribute nothing; malformed JSON yields []. */
export function parseSignedTaskIds(
  metaJson: string | null | undefined,
): string[] {
  if (!metaJson || typeof metaJson !== 'string') return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(metaJson);
  } catch {
    return [];
  }
  const tasks = (parsed as { tasks?: unknown })?.tasks;
  if (!Array.isArray(tasks)) return [];
  const ids: string[] = [];
  for (const item of tasks) {
    if (item && typeof item === 'object') {
      const taskId = (item as { taskId?: unknown }).taskId;
      if (typeof taskId === 'string' && taskId.trim() !== '') {
        ids.push(taskId);
      }
    }
  }
  return ids;
}

/** Fold a set of TASKS_SIGNED AuditEvents into the derived signed
    state: Map<taskId, { signatoryId, signedAt }>. When several events
    cover the same task, the EARLIEST signing wins (it is the first
    audited proof; later ones cannot rewrite history). */
export function collectAuditedSignatures(
  events: TasksSignedEventLike[],
): Map<string, AuditedSignature> {
  const map = new Map<string, AuditedSignature>();
  for (const ev of events ?? []) {
    const signedAt = toIso(ev?.createdAt);
    const signatoryId = typeof ev?.actorId === 'string' ? ev.actorId : '';
    for (const taskId of parseSignedTaskIds(ev?.metaJson)) {
      const existing = map.get(taskId);
      if (!existing || (signedAt && signedAt < existing.signedAt)) {
        map.set(taskId, { signatoryId, signedAt });
      }
    }
  }
  return map;
}

/** Build the server-side task universe from task groups:
    Map<taskId, { taskId, ata, title, taskText }>. First occurrence of
    an ID wins, so callers control precedence by group order. */
export function buildTaskUniverse(
  groups: LogbookTaskGroup[],
): Map<string, SignRequestTaskItem> {
  const universe = new Map<string, SignRequestTaskItem>();
  for (const g of groups ?? []) {
    for (const t of g.tasks ?? []) {
      if (!universe.has(t.id)) {
        universe.set(t.id, {
          taskId: t.id,
          ata: g.ata ?? '',
          title: g.title ?? '',
          taskText: t.text ?? '',
        });
      }
    }
  }
  return universe;
}

/** Build the payload task items for a signature request from task IDs,
    deriving ata/title/taskText from the universe (never trusting the
    client). Returns null when ANY id is unknown — the caller rejects
    the whole request (400) rather than signing a partial/foreign set. */
export function buildSignRequestTaskItems(
  taskIds: unknown,
  universe: Map<string, SignRequestTaskItem>,
): SignRequestTaskItem[] | null {
  if (!Array.isArray(taskIds) || taskIds.length === 0) return null;
  const items: SignRequestTaskItem[] = [];
  for (const raw of taskIds) {
    if (typeof raw !== 'string' || raw.trim() === '') return null;
    const item = universe.get(raw);
    if (!item) return null;
    items.push({ ...item });
  }
  return items;
}
