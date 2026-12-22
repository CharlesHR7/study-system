'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import {
  getStudentState,
  hasLogbookFeaturesFromState,
} from '@/lib/entitlementsClient';
import { licenceUnlockHref } from '@/lib/routes';
import {
  getLogbookTaskGroups,
  groupRanges,
  countTasks,
  arraysToTaskStateById,
  taskStateByIdToArrays,
  legacyArraysToTaskStateById,
  type TaskEntryState,
  type TaskStatus,
} from '@/lib/logbookTasks';
import {
  buildMirrorPayload,
  mirrorContentHash,
  payloadToTaskStateById,
  type MirrorPayload,
} from '@/lib/logbookMirror';

/* ============================
   API helpers
============================ */

async function apiListSignatories(logbookId: string) {
  const res = await fetch(
    `/api/signatories/list?logbookId=${encodeURIComponent(logbookId)}`,
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to load signatories');
  return json as { signatories: any[] };
}

async function apiUpsertSignatory(payload: any) {
  const res = await fetch('/api/signatories/upsert', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to save signatory');
  return json as { signatory: any };
}

type SignedTasksResponse = {
  signed: Array<{ taskId: string; signatoryId: string; signedAt: string }>;
  pending: Array<{ taskId: string; signatoryId: string; expiresAt: string }>;
};

async function apiGetSignedTasks(logbookId: string) {
  const res = await fetch(
    `/api/logbook/signed-tasks?logbookId=${encodeURIComponent(logbookId)}`,
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to load signed tasks');
  return json as SignedTasksResponse;
}

async function apiCreateSignRequest(payload: {
  logbookId: string;
  signatoryId: string;
  tasks: Array<{ taskId: string }>;
}) {
  const res = await fetch('/api/sign-request/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to create signature request');
  return json as { ok: boolean };
}

/* ---- CRIT-2 step (a): server mirror of the record ----
   Both helpers are fail-soft: they never throw. A null/false result
   (table not created yet, offline, any error) leaves the local
   logbook behaviour completely untouched. */
type LogbookStateResponse = {
  snapshot: {
    payload: MirrorPayload;
    contentHash: string;
    updatedAt: string;
  } | null;
  mirrorAvailable?: boolean;
};

type ApiGetLogbookStateResult =
  | { ok: true; snapshot: LogbookStateResponse['snapshot']; mirrorAvailable?: boolean }
  | { ok: false };

// Discriminated result: a FAILED fetch (network error / non-OK) is
// { ok: false } and is NEVER conflated with a successful read of an
// empty mirror ({ ok: true, snapshot: null }). Callers must not run
// a degrading write (hydrate / one-time import) on { ok: false }.
async function apiGetLogbookState(
  logbookId: string,
): Promise<ApiGetLogbookStateResult> {
  try {
    const res = await fetch(
      `/api/logbook/state?logbookId=${encodeURIComponent(logbookId)}`,
    );
    if (!res.ok) return { ok: false };
    const json = (await res.json()) as LogbookStateResponse;
    return {
      ok: true,
      snapshot: json.snapshot ?? null,
      mirrorAvailable: json.mirrorAvailable,
    };
  } catch {
    return { ok: false };
  }
}

async function apiPutLogbookState(
  logbookId: string,
  payload: MirrorPayload,
  contentHash: string,
  orphanCount: number,
): Promise<boolean> {
  try {
    const res = await fetch('/api/logbook/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logbookId, payload, contentHash, orphanCount }),
    });
    if (!res.ok) return false;
    const json = await res.json().catch(() => null);
    return !!json?.ok;
  } catch {
    return false;
  }
}

async function apiSendVerify(signatoryId: string) {
  const res = await fetch('/api/signatories/send-verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ signatoryId }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to send email');
  return json as { ok: boolean };
}

/* ============================
   Types
============================ */

type SignatoryStatus = 'DRAFT' | 'VERIFIED' | 'PENDING';

type Signatory = {
  id: string;
  slotNumber: number; // 1..15
  name: string;
  email: string; // UI only (not printed)
  licenceNumber: string;
  initials: string;
  signatureSvg: string; // stored + printed preview
  dateSigned: string; // yyyy-mm-dd
  status: SignatoryStatus;
};

type SignatoryCopyFile = {
  signatoryIndex: number; // 0..14
  file: File;
  url: string; // object URL (images only)
};

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

const LOGO_SRC = '/logo.png'; // logótipo da casa (Hangar 101), em /public

const signatoryRows = Array.from({ length: 15 }, (_, i) => i);

/** A licença/categoria impressa na capa de um logbook: TC (M/E/S/B)
    ou a categoria Part-66 do logbook EASA (A/B1/B2/B3). É SEMPRE
    derivada da licenceKey da rota — nunca uma escolha livre. */
type CoverLicenceType = 'M' | 'E' | 'S' | 'B' | 'A' | 'B1' | 'B2' | 'B3';

const COVER_LICENCE_TYPES: readonly string[] = [
  'M', 'E', 'S', 'B', 'A', 'B1', 'B2', 'B3',
];

function storageKey(logbookId: string, suffix: string) {
  return `ameone_logbook_${logbookId}_${suffix}`;
}

export default function LogbookUI({
  logbookId,
  licenceKey = 'm',
}: {
  logbookId: string;
  licenceKey?: string;
}) {
  // The task list belongs to the logbook's route (M/E/S/Balloons, or
  // the EASA Part-66 category), not to the cover-letter selector:
  // TC AWM 566 Appendix B – Part 1 gives M and E the same 386-task
  // ATA pool, S adds its 104 specific tasks (490 total), and Balloons
  // keeps the legacy list until the official Part 2 text is
  // retrieved. The EASA logbooks (easa-a/b1/b2/b3) share the single
  // Appendix II to AMC to Part-66 Section A pool (486 tasks).
  // Data + IDs: src/lib/logbookTasks.ts / logbookTasksEasa.ts.
  const TASK_GROUPS = useMemo(
    () => getLogbookTaskGroups(licenceKey),
    [licenceKey],
  );
  const isEasa = licenceKey.startsWith('easa-');
  const GROUP_RANGES = useMemo(() => groupRanges(TASK_GROUPS), [TASK_GROUPS]);
  const TOTAL_ROWS = useMemo(() => countTasks(TASK_GROUPS), [TASK_GROUPS]);
  // Flat stable task IDs in row order (rowIndex -> taskId).
  const TASK_IDS = useMemo(
    () => TASK_GROUPS.flatMap((g) => g.tasks.map((t) => t.id)),
    [TASK_GROUPS],
  );

  // The save effect must not run before the load effect has hydrated
  // state from localStorage (it would overwrite the saved blob with
  // the initial empty state).
  const hydratedRef = useRef(false);

  /* ---- CRIT-2 step (a) mirror bookkeeping ----
     lastMirroredHashRef: content hash of the last payload the server
     confirmed (or of the snapshot we hydrated from) — the save effect
     only PUTs when the canonical hash differs from it.
     mirrorHydratedRef: false until BOTH the local load and the
     server-hydration attempt have completed; the save effect must
     never PUT before that (it could mirror the initial empty state
     over a good snapshot — the parecer's named worst bug of this step).
     localBlobPresentRef: whether a local blob existed at open time,
     which decides hydrate-from-server vs. one-time import. */
  const lastMirroredHashRef = useRef<string | null>(null);
  const mirrorHydratedRef = useRef(false);
  const localBlobPresentRef = useRef(false);
  const mirrorAttemptRef = useRef<string | null>(null);
  const mirrorTimerRef = useRef<number | null>(null);
  /* ---- Funções do passe no logbook (modelo do dono, 12/dez/2026) ----
     Abrir o logbook e registar tarefas é do GRATUITO. Imprimir,
     adicionar o mecânico signatário e pedir assinaturas exigem passe
     (flag `logbook` da licença, do avulso ou de grant). null = ainda
     a carregar: a UI não tranca até saber — e o gate que VALE é o do
     servidor (signatories/*, signatory/*, sign-request/create). */
  const [logbookFeatures, setLogbookFeatures] = useState<boolean | null>(
    null,
  );
  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await getStudentState();
      if (alive) {
        setLogbookFeatures(hasLogbookFeaturesFromState(s, licenceKey));
      }
    })();
    return () => {
      alive = false;
    };
  }, [licenceKey]);
  const featuresLocked = logbookFeatures === false;

  const [dbSignatoriesLoaded, setDbSignatoriesLoaded] = useState(false);
  // Step 4.3 outcome, recorded SEPARATELY for success vs failure:
  // dbSignatoriesLoaded flips ONLY on success. On failure the mirror
  // effect never runs this session (no hydrate, no import, mirror
  // guard unflipped) and the load is retried on the next open.
  const dbSignatoriesLoadOkRef = useRef(false);
  const [dbSignatoriesLoadFailed, setDbSignatoriesLoadFailed] =
    useState(false);

  // Debounced (2 s) fire-and-forget mirror PUT. On success the hash
  // is recorded; on any failure nothing is recorded, so the next
  // save cycle retries. Never throws, never blocks the UI.
  const scheduleMirrorPut = (
    payload: MirrorPayload,
    contentHash: string,
    orphanCount: number,
  ) => {
    if (mirrorTimerRef.current) window.clearTimeout(mirrorTimerRef.current);
    mirrorTimerRef.current = window.setTimeout(() => {
      void (async () => {
        const ok = await apiPutLogbookState(
          payload.logbookId,
          payload,
          contentHash,
          orphanCount,
        );
        if (ok) lastMirroredHashRef.current = contentHash;
      })();
    }, 2000);
  };

  const [applicantName, setApplicantName] = useState('');
  const [fileNumber, setFileNumber] = useState('');

  // A licença da capa é a DESTE logbook — a da rota que o abre
  // (m/e/s/balloons, ou a categoria Part-66 das rotas easa-*) —
  // nunca uma escolha livre: cada página de logbook é de uma
  // licença só. O selector livre antigo, com default 'M', punha
  // "Licence: M — Airplane & Helicopter" na capa do logbook de
  // Balloons (verificação autenticada como Compra Teste,
  // 22/dez/2026). Valores guardados que divirjam são corrigidos
  // para a licença própria nos carregamentos.
  const ownLicenceType: CoverLicenceType =
    licenceKey === 'e'
      ? 'E'
      : licenceKey === 's'
        ? 'S'
        : licenceKey === 'balloons'
          ? 'B'
          : licenceKey === 'easa-a'
            ? 'A'
            : licenceKey === 'easa-b1'
              ? 'B1'
              : licenceKey === 'easa-b2'
                ? 'B2'
                : licenceKey === 'easa-b3'
                  ? 'B3'
                  : 'M';
  const [licenceType, setLicenceType] = useState<CoverLicenceType>(
    ownLicenceType,
  );

  const generatedDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [signatories, setSignatories] = useState<Signatory[]>(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: '',
        slotNumber: i + 1,
        name: '',
        email: '',
        licenceNumber: '',
        initials: '',
        signatureSvg: '',
        dateSigned: '',
        status: 'DRAFT' as SignatoryStatus,
      })) as Signatory[],
  );

  const [copies, setCopies] = useState<SignatoryCopyFile[]>([]);

  const [taskStatus, setTaskStatus] = useState<TaskStatus[]>(() =>
    Array(TOTAL_ROWS).fill('pending'),
  );
  const [dateCompleted, setDateCompleted] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );
  const [aircraftOrComponent, setAircraftOrComponent] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );
  const [regOrSerial, setRegOrSerial] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );
  const [initialsField, setInitialsField] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );
  // EASA-only per-entry fields (organização + referência AMM/IPC/
  // SRM). Existem em todos os logbooks por uniformidade do estado —
  // nos TC ficam sempre '' e nenhuma coluna os mostra.
  const [organisation, setOrganisation] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );
  const [reference, setReference] = useState<string[]>(() =>
    Array(TOTAL_ROWS).fill(''),
  );

  const [selectedSignatoryIndex, setSelectedSignatoryIndex] = useState<
    number[]
  >(() => Array(TOTAL_ROWS).fill(-1));
  const [signedBySignatoryIndex, setSignedBySignatoryIndex] = useState<
    number[]
  >(() => Array(TOTAL_ROWS).fill(-1));

  /* ---- CRIT-2a delta (FIX 3): latest-state mirror for the import ----
     Reassigned on EVERY render, so it always holds the newest cover /
     task arrays / signatories. The one-time import reads this ref
     AFTER its GET resolves — never the state captured before the
     await — so an edit made during the GET window is included. */
  const latestMirrorStateRef = useRef({
    applicantName: '',
    fileNumber: '',
    licenceType: 'M' as CoverLicenceType,
    signatories: [] as Signatory[],
    taskStatus: [] as TaskStatus[],
    dateCompleted: [] as string[],
    aircraftOrComponent: [] as string[],
    regOrSerial: [] as string[],
    initialsField: [] as string[],
    organisation: [] as string[],
    reference: [] as string[],
    selectedSignatoryIndex: [] as number[],
    signedBySignatoryIndex: [] as number[],
  });
  latestMirrorStateRef.current = {
    applicantName,
    fileNumber,
    licenceType,
    signatories,
    taskStatus,
    dateCompleted,
    aircraftOrComponent,
    regOrSerial,
    initialsField,
    organisation,
    reference,
    selectedSignatoryIndex,
    signedBySignatoryIndex,
  };
  const buildMirrorPayloadFromLatest = () => {
    const latest = latestMirrorStateRef.current;
    const slotToId = new Map<number, string>();
    latest.signatories.forEach((s) => {
      if (s.id) slotToId.set(s.slotNumber, s.id);
    });
    const latestTaskStateById = arraysToTaskStateById(
      {
        taskStatus: latest.taskStatus,
        dateCompleted: latest.dateCompleted,
        aircraftOrComponent: latest.aircraftOrComponent,
        regOrSerial: latest.regOrSerial,
        initialsField: latest.initialsField,
        organisation: latest.organisation,
        reference: latest.reference,
        selectedSignatoryIndex: latest.selectedSignatoryIndex,
        signedBySignatoryIndex: latest.signedBySignatoryIndex,
      },
      TASK_GROUPS,
    );
    return buildMirrorPayload({
      logbookId,
      cover: {
        applicantName: latest.applicantName,
        fileNumber: latest.fileNumber,
        licenceType: latest.licenceType,
      },
      taskStateById: latestTaskStateById,
      slotToId,
    });
  };

  const [expandedGroups, setExpandedGroups] = useState<boolean[]>(() =>
    TASK_GROUPS.map(() => false),
  );

  // Signatory Information accordion (owner, 2026-12-03): the 15-row
  // signatory table can be collapsed on screen, in the house accordion
  // pattern (header-button, aria-expanded, chevron). Default stays
  // EXPANDED — the current behaviour — because signatories are the
  // setup step: they must exist before any task can be signed. The
  // choice persists in the same localStorage blob as everything else,
  // and printing always expands it (see the beforeprint hook).
  const [signatoriesExpanded, setSignatoriesExpanded] = useState(true);

  // (The old sign-warning state lived here; it only served the Sign
  // button's local-signing effect, removed in the CRIT-3 containment.)

  /* ---- CRIT-3 full fix (Block 3): DERIVED audited signature state ----
     A row is signed ONLY when the server says an AuditEvent
     TASKS_SIGNED covers its taskId (GET /api/logbook/signed-tasks).
     This overlay wins over the local blob: local state can neither
     create an audited signature nor erase one. Local 'signed' marks
     with no AuditEvent behind them stay visible as legacy
     ("Local signature — not verified") and can be regularized by
     sending a real signature request. */
  const [auditedSigned, setAuditedSigned] = useState<
    Map<string, { signatoryId: string; signedAt: string }>
  >(() => new Map());
  const [pendingSignRequests, setPendingSignRequests] = useState<
    Map<string, { signatoryId: string; expiresAt: string }>
  >(() => new Map());
  const [signRequestMsg, setSignRequestMsg] = useState<Record<string, string>>({});
  const [signRequestBusy, setSignRequestBusy] = useState<Record<string, boolean>>({});

  const refreshSignedTasks = async () => {
    try {
      const data = await apiGetSignedTasks(logbookId);
      setAuditedSigned(
        new Map(
          (data.signed || []).map((s) => [
            s.taskId,
            { signatoryId: s.signatoryId, signedAt: s.signedAt },
          ]),
        ),
      );
      setPendingSignRequests(
        new Map(
          (data.pending || []).map((p) => [
            p.taskId,
            { signatoryId: p.signatoryId, expiresAt: p.expiresAt },
          ]),
        ),
      );
    } catch {
      // if it fails, keep whatever derived state we already have
    }
  };

  useEffect(() => {
    void refreshSignedTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logbookId]);

  /** ---- Persistence (localStorage) ---- */
  useEffect(() => {
    // load
    try {
      const saved = localStorage.getItem(storageKey(logbookId, 'ui_v1'));
      if (saved) {
        localBlobPresentRef.current = true;
        const parsed = JSON.parse(saved);

        if (parsed?.applicantName !== undefined)
          setApplicantName(parsed.applicantName);
        if (parsed?.fileNumber !== undefined) setFileNumber(parsed.fileNumber);

        // ✅ allow loading older values safely — mas a capa é
        // sempre a licença deste logbook (ownLicenceType).
        if (parsed?.licenceType) {
          const t = String(parsed.licenceType).toUpperCase();
          if (COVER_LICENCE_TYPES.includes(t)) {
            setLicenceType(ownLicenceType);
          } else if (t === 'M1/M2' || t === 'M1M2') {
            setLicenceType(ownLicenceType); // previous value -> own licence
          }
        }

        // compatibility for old shapes ("licence"/"date" etc)
        if (Array.isArray(parsed?.signatories)) {
          const incoming = parsed.signatories as any[];
          const normalized: Signatory[] = Array.from({ length: 15 }, (_, i) => {
            const s = incoming[i] || {};
            return {
              id: String(s.id || ''),
              slotNumber: Number(s.slotNumber || i + 1),
              name: String(s.name || ''),
              email: String(s.email || ''),
              licenceNumber: String(s.licenceNumber || s.licence || ''),
              initials: String(s.initials || ''),
              signatureSvg: String(s.signatureSvg || ''),
              dateSigned: String(s.dateSigned || s.date || ''),
              status: (s.status as SignatoryStatus) || 'DRAFT',
            };
          });
          setSignatories(normalized);
        }

        // Task state — v2 blobs are keyed by stable task ID. A v1 blob
        // (positional arrays over the 11 legacy tasks) is migrated
        // through LEGACY_TASK_IDS: those tasks are the official
        // list's first 11 in the same order, so every signed record
        // lands on the same task it was signed on.
        let byId: Record<string, TaskEntryState> | null = null;
        if (parsed?.taskStateById && typeof parsed.taskStateById === 'object') {
          byId = parsed.taskStateById as Record<string, TaskEntryState>;
        } else if (
          Array.isArray(parsed?.taskStatus) ||
          Array.isArray(parsed?.dateCompleted) ||
          Array.isArray(parsed?.signedBySignatoryIndex)
        ) {
          byId = legacyArraysToTaskStateById(parsed);
        }
        if (byId) {
          const arr = taskStateByIdToArrays(byId, TASK_GROUPS);
          setTaskStatus(arr.taskStatus);
          setDateCompleted(arr.dateCompleted);
          setAircraftOrComponent(arr.aircraftOrComponent);
          setRegOrSerial(arr.regOrSerial);
          setInitialsField(arr.initialsField);
          setOrganisation(arr.organisation);
          setReference(arr.reference);
          setSelectedSignatoryIndex(arr.selectedSignatoryIndex);
          setSignedBySignatoryIndex(arr.signedBySignatoryIndex);
        }

        if (
          parsed?.expandedByGroupKey &&
          typeof parsed.expandedByGroupKey === 'object'
        ) {
          setExpandedGroups(
            TASK_GROUPS.map((g) => !!parsed.expandedByGroupKey[g.key]),
          );
        } else if (Array.isArray(parsed?.expandedGroups)) {
          // Legacy positional: the new list starts with the same
          // chapters (05, 06, 07) in the same order, so indices align.
          setExpandedGroups(
            TASK_GROUPS.map((_, i) => !!parsed.expandedGroups[i]),
          );
        }

        if (parsed?.signatoriesExpanded !== undefined)
          setSignatoriesExpanded(!!parsed.signatoriesExpanded);
      }
    } catch {
      // ignore
    }
    hydratedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logbookId]);

  useEffect(() => {
    // save (only after the load effect has hydrated state — otherwise
    // the initial empty state would overwrite the saved blob)
    if (!hydratedRef.current) return;
    const t = window.setTimeout(() => {
      try {
        // Per-task state persists keyed by stable task ID (v2), so the
        // task list can grow or be reordered without remapping signed
        // records. Group expansion persists by group key for the
        // same reason.
        const taskStateById = arraysToTaskStateById(
          {
            taskStatus,
            dateCompleted,
            aircraftOrComponent,
            regOrSerial,
            initialsField,
            organisation,
            reference,
            selectedSignatoryIndex,
            signedBySignatoryIndex,
          },
          TASK_GROUPS,
        );
        const expandedByGroupKey: Record<string, boolean> = {};
        TASK_GROUPS.forEach((g, i) => {
          expandedByGroupKey[g.key] = !!expandedGroups[i];
        });
        localStorage.setItem(
          storageKey(logbookId, 'ui_v1'),
          JSON.stringify({
            applicantName,
            fileNumber,
            licenceType,
            signatories,
            taskStateVersion: 2,
            taskStateById,
            expandedByGroupKey,
            signatoriesExpanded,
          }),
        );
      } catch {
        // ignore
      }

      // CRIT-2 step (a): mirror the same state to the server — only
      // after hydration (local load + server attempt) has completed,
      // and only when the canonical payload's hash differs from the
      // last mirrored hash. Fully fail-soft: a failed PUT changes
      // nothing locally and is retried on the next save cycle. The
      // local blob above is never deleted or downgraded by the mirror.
      try {
        if (mirrorHydratedRef.current) {
          const slotToId = new Map<number, string>();
          signatories.forEach((s) => {
            if (s.id) slotToId.set(s.slotNumber, s.id);
          });
          // (Recomputed here: the local-save taskStateById above is
          // scoped to its own try block.)
          const mirrorTaskStateById = arraysToTaskStateById(
            {
              taskStatus,
              dateCompleted,
              aircraftOrComponent,
              regOrSerial,
              initialsField,
              organisation,
              reference,
              selectedSignatoryIndex,
              signedBySignatoryIndex,
            },
            TASK_GROUPS,
          );
          const { payload, orphans } = buildMirrorPayload({
            logbookId,
            cover: { applicantName, fileNumber, licenceType },
            taskStateById: mirrorTaskStateById,
            slotToId,
          });
          const hash = mirrorContentHash(payload);
          if (hash !== lastMirroredHashRef.current) {
            scheduleMirrorPut(payload, hash, orphans.length);
          }
        }
      } catch {
        // mirror is best-effort only
      }
    }, 250);

    return () => window.clearTimeout(t);
  }, [
    logbookId,
    TASK_GROUPS,
    applicantName,
    fileNumber,
    licenceType,
    signatories,
    taskStatus,
    dateCompleted,
    aircraftOrComponent,
    regOrSerial,
    initialsField,
    organisation,
    reference,
    selectedSignatoryIndex,
    signedBySignatoryIndex,
    expandedGroups,
    signatoriesExpanded,
  ]);

  const expandedGroupsRef = useRef(expandedGroups);
  const signatoriesExpandedRef = useRef(signatoriesExpanded);
  useEffect(() => {
    expandedGroupsRef.current = expandedGroups;
    signatoriesExpandedRef.current = signatoriesExpanded;
  }, [expandedGroups, signatoriesExpanded]);

  useEffect(() => {
    // Imprimir = documento completo: TODOS os grupos ATA e a tabela
    // de signatários expandem para a impressão, qualquer que seja o
    // estado no ecrã — e o ecrã volta ao que estava no afterprint.
    // flushSync: sem ele, o setState do beforeprint pode não
    // renderizar antes de o browser fotografar a página para a
    // pré-visualização (era assim que secções recolhidas saíam
    // impressas recolhidas — queixa do dono, 22/dez/2026). O
    // matchMedia('print') cobre os browsers que não disparam
    // beforeprint a tempo.
    let saved: { groups: boolean[]; signatories: boolean } | null = null;
    const expandForPrint = () => {
      if (saved) return;
      saved = {
        groups: expandedGroupsRef.current,
        signatories: signatoriesExpandedRef.current,
      };
      flushSync(() => {
        setExpandedGroups(TASK_GROUPS.map(() => true));
        setSignatoriesExpanded(true);
      });
    };
    const restoreAfterPrint = () => {
      if (!saved) return;
      const s = saved;
      saved = null;
      setExpandedGroups(s.groups);
      setSignatoriesExpanded(s.signatories);
    };
    const mq = window.matchMedia('print');
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) expandForPrint();
      else restoreAfterPrint();
    };
    window.addEventListener('beforeprint', expandForPrint);
    window.addEventListener('afterprint', restoreAfterPrint);
    mq.addEventListener?.('change', onMq);
    return () => {
      window.removeEventListener('beforeprint', expandForPrint);
      window.removeEventListener('afterprint', restoreAfterPrint);
      mq.removeEventListener?.('change', onMq);
    };
  }, [TASK_GROUPS]);

  useEffect(() => {
    return () => {
      copies.forEach((c) => URL.revokeObjectURL(c.url));
    };
  }, [copies]);

  /** =========================================================
   * Step 4.3 — Load signatories from DB on open
   * ======================================================= */
  useEffect(() => {
    (async () => {
      try {
        const { signatories: dbRows } = await apiListSignatories(logbookId);

        const next: Signatory[] = Array.from({ length: 15 }, (_, i) => ({
          id: '',
          slotNumber: i + 1,
          name: '',
          email: '',
          licenceNumber: '',
          initials: '',
          signatureSvg: '',
          dateSigned: '',
          status: 'DRAFT',
        }));

        for (const s of dbRows || []) {
          const idx = (s.slotNumber || 1) - 1;
          if (idx >= 0 && idx < 15) {
            next[idx] = {
              id: String(s.id || ''),
              slotNumber: Number(s.slotNumber || idx + 1),
              name: String(s.name || ''),
              email: String(s.email || ''),
              licenceNumber: String(s.licenceNumber || ''),
              initials: String(s.initials || ''),
              signatureSvg: String(s.signatureSvg || ''),
              dateSigned: String(s.dateSigned || ''),
              status: (s.status as SignatoryStatus) || 'DRAFT',
            };
          }
        }

        setSignatories(next);
        // SUCCESS recorded separately: only now may the CRIT-2a
        // mirror effect run — it needs the DB signatories
        // (slot -> id / id -> index) before it can import or
        // hydrate without inventing signatory references.
        dbSignatoriesLoadOkRef.current = true;
        setDbSignatoriesLoaded(true);
      } catch {
        // FAILURE recorded separately: keep local state, do NOT flip
        // dbSignatoriesLoaded, do NOT hydrate from a snapshot and do
        // NOT run the one-time import this session. The mirror guard
        // (mirrorHydratedRef) stays unflipped; the load retries on
        // the next open. Local behaviour is unaffected.
        dbSignatoriesLoadOkRef.current = false;
        setDbSignatoriesLoadFailed(true);
      }
    })();
  }, [logbookId]);

  /* =========================================================
   * CRIT-2 step (a) — server mirror: hydrate or one-time import
   * =========================================================
   * Runs once per logbook, after the local load and after the DB
   * signatories have loaded (Step 4.3). Three cases:
   * - local blob ABSENT + snapshot exists -> hydrate state from the
   *   snapshot and record its hash, so the save effect does not
   *   immediately re-PUT identical content;
   * - local blob EXISTS + no snapshot -> one-time import: PUT the
   *   canonical payload built from local state (the route writes
   *   AuditEvent TASK_RECORDS_IMPORTED on this first snapshot). A
   *   failed PUT marks nothing — the save cycle retries it;
   * - BOTH exist -> local wins (current behaviour); the mirror is
   *   refreshed from local on the next change via the hash rule.
   * No conflict UI (that is step (b) territory) and the local blob
   * is never deleted or downgraded here. Fail-soft throughout. */
  useEffect(() => {
    if (!dbSignatoriesLoaded) return;
    if (!dbSignatoriesLoadOkRef.current) return;
    if (dbSignatoriesLoadFailed) return;
    if (mirrorAttemptRef.current === logbookId) return;
    mirrorAttemptRef.current = logbookId;
    (async () => {
      try {
        const result = await apiGetLogbookState(logbookId);
        if (!result.ok) {
          // READ FAILURE is not READ-EMPTY: abort WITHOUT flipping
          // mirrorHydratedRef. The mirror stays write-locked for the
          // whole session, so no PUT can overwrite a good snapshot
          // with a mostly-empty payload after a transient GET
          // failure. It retries on the next open.
          return;
        }
        const snapshot = result.snapshot;

        if (snapshot?.payload) {
          if (!localBlobPresentRef.current) {
            const payload = snapshot.payload;
            // slot -> index from the LATEST DB signatories: the
            // array position IS slotNumber - 1.
            const idToIndex = new Map<string, number>();
            latestMirrorStateRef.current.signatories.forEach((s, i) => {
              if (s.id) idToIndex.set(s.id, i);
            });
            const byId = payloadToTaskStateById(payload, idToIndex);
            const arr = taskStateByIdToArrays(byId, TASK_GROUPS);
            setApplicantName(payload.cover.applicantName);
            setFileNumber(payload.cover.fileNumber);
            const t = String(payload.cover.licenceType).toUpperCase();
            if (COVER_LICENCE_TYPES.includes(t)) {
              // A capa é sempre a licença deste logbook.
              setLicenceType(ownLicenceType);
            }
            setTaskStatus(arr.taskStatus);
            setDateCompleted(arr.dateCompleted);
            setAircraftOrComponent(arr.aircraftOrComponent);
            setRegOrSerial(arr.regOrSerial);
            setInitialsField(arr.initialsField);
            setOrganisation(arr.organisation);
            setReference(arr.reference);
            setSelectedSignatoryIndex(arr.selectedSignatoryIndex);
            setSignedBySignatoryIndex(arr.signedBySignatoryIndex);
            lastMirroredHashRef.current = snapshot.contentHash;
          }
          mirrorHydratedRef.current = true;
        } else if (localBlobPresentRef.current) {
          // One-time import — payload rebuilt from the LATEST state
          // (latestMirrorStateRef, read after the GET resolved),
          // never from the state captured before the await.
          const { payload, orphans } = buildMirrorPayloadFromLatest();
          const hash = mirrorContentHash(payload);
          const ok = await apiPutLogbookState(
            logbookId,
            payload,
            hash,
            orphans.length,
          );
          if (ok) lastMirroredHashRef.current = hash;
          mirrorHydratedRef.current = true;
          // An edit made during the GET/PUT window is in the latest
          // ref but not in the import: mirror it immediately as a
          // follow-up PUT instead of leaving it unmirrored.
          const followUp = buildMirrorPayloadFromLatest();
          const followUpHash = mirrorContentHash(followUp.payload);
          if (followUpHash !== lastMirroredHashRef.current) {
            scheduleMirrorPut(
              followUp.payload,
              followUpHash,
              followUp.orphans.length,
            );
          }
        } else {
          mirrorHydratedRef.current = true;
        }
      } catch {
        // fail-soft: mirror problems never affect the local logbook.
        // mirrorHydratedRef is NOT flipped on this path either: a
        // failed read must never lead to a degrading write.
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logbookId, dbSignatoriesLoaded]);

  // Delta fix (reviews 08 LOW / 05 LOW-4, 4 Dec 2026): the counts
  // must agree with display/print. getRowStatusLabel already shows
  // an audited-signed row as "Signed" WHATEVER its local status is —
  // so applicable(row) = local status !== 'na' OR audited-signed,
  // and signed(row) = audited-signed. (Before, a local 'na' left on
  // an audited row dropped it from BOTH counts while the row still
  // displayed and printed "Signed".)
  const totalApplicable = useMemo(
    () =>
      taskStatus.filter(
        (s, i) => s !== 'na' || auditedSigned.has(TASK_IDS[i]),
      ).length,
    [taskStatus, auditedSigned, TASK_IDS],
  );
  // CRIT-3 (Block 0 containment → Block 3 full fix, 4 Dec 2026):
  // signedCount is DERIVED — it counts rows whose taskId is covered
  // by an AuditEvent TASKS_SIGNED on the server, regardless of the
  // row's local status. A local 'signed' mark with no AuditEvent
  // behind it is legacy: shown as "Local signature — not verified",
  // excluded from this count and from print-as-signed, and
  // regularizable via a signature request.
  const localSignedCount = useMemo(
    () =>
      taskStatus.filter(
        (s, i) => s === 'signed' && !auditedSigned.has(TASK_IDS[i]),
      ).length,
    [taskStatus, auditedSigned, TASK_IDS],
  );
  const signedCount = useMemo(
    () =>
      taskStatus.filter((_, i) => auditedSigned.has(TASK_IDS[i])).length,
    [taskStatus, auditedSigned, TASK_IDS],
  );
  const progressPercent =
    totalApplicable === 0
      ? 0
      : Math.round((signedCount / totalApplicable) * 100);

  // EASA coverage (vista de orientação): tarefas do Appendix II com
  // experiência registada (data preenchida) ou assinadas, sobre as
  // aplicáveis. A referência do AMC 66.A.30 é uma amostra
  // representativa de ~50% das tarefas relevantes para a categoria —
  // o medidor NÃO promete aceitação: quem confirma é a autoridade
  // competente do Estado-Membro.
  const easaCoveredCount = useMemo(
    () =>
      taskStatus.filter(
        (s, i) =>
          s !== 'na' &&
          (dateCompleted[i] !== '' || auditedSigned.has(TASK_IDS[i])),
      ).length,
    [taskStatus, dateCompleted, auditedSigned],
  );
  const easaCoveragePercent =
    totalApplicable === 0
      ? 0
      : Math.round((easaCoveredCount / totalApplicable) * 100);

  const isRowLocked = (status: TaskStatus) => status === 'signed' || status === 'na';

  const toggleGroup = (groupIndex: number) => {
    setExpandedGroups((prev) => prev.map((v, i) => (i === groupIndex ? !v : v)));
  };

  const expandAll = () => setExpandedGroups(TASK_GROUPS.map(() => true));
  const collapseAll = () => setExpandedGroups(TASK_GROUPS.map(() => false));

  const setRowStatus = (rowIndex: number, next: TaskStatus) => {
    setTaskStatus((prev) => prev.map((s, i) => (i === rowIndex ? next : s)));
  };

  const markGroupNA = (groupIndex: number) => {
    const { start, end } = GROUP_RANGES[groupIndex];
    setTaskStatus((prev) =>
      prev.map((s, i) =>
        // Audited-signed rows are never locally re-marked N/A.
        i >= start && i <= end && !auditedSigned.has(TASK_IDS[i]) ? 'na' : s,
      ),
    );
  };

  const undoGroupNA = (groupIndex: number) => {
    const { start, end } = GROUP_RANGES[groupIndex];
    setTaskStatus((prev) =>
      prev.map((s, i) =>
        i >= start && i <= end && s === 'na' ? 'pending' : s,
      ),
    );
  };

  const getStatusLabel = (status: TaskStatus) => {
    // A LOCAL 'signed' status with no AuditEvent behind it is legacy:
    // labelled for what it is, never as plain "Signed". (Audited rows
    // are labelled through getRowStatusLabel below.)
    if (status === 'signed') return 'Local signature — not verified';
    if (status === 'na') return 'Marked N/A';
    return 'Pending';
  };

  // Display label for a row: the derived (audited) state wins over the
  // local blob — an audited-signed row reads "Signed" whatever the
  // local status says, and a row with an open signature request reads
  // "Awaiting signature".
  const getRowStatusLabel = (rowIndex: number) => {
    const taskId = TASK_IDS[rowIndex];
    if (auditedSigned.has(taskId)) return 'Signed';
    if (taskStatus[rowIndex] !== 'signed' && pendingSignRequests.has(taskId))
      return 'Awaiting signature';
    return getStatusLabel(taskStatus[rowIndex]);
  };

  // "Request signature" / "Resend request": asks the signatory to sign
  // through the emailed link (the audited remote flow). This NEVER
  // marks the row signed locally — the row becomes signed only when
  // the signatory confirms and the server records TASKS_SIGNED.
  const requestSignature = async (rowIndex: number) => {
    const taskId = TASK_IDS[rowIndex];
    if (featuresLocked) {
      // Defesa em profundidade: o botão nem é renderizado sem passe,
      // e o servidor recusa de qualquer forma (sign-request/create).
      setSignRequestMsg((prev) => ({
        ...prev,
        [taskId]:
          'Signature requests are included with a pass — the free tier records entries only.',
      }));
      return;
    }
    const selIdx = selectedSignatoryIndex[rowIndex];
    const sigIdx =
      selIdx >= 0 ? selIdx : signedBySignatoryIndex[rowIndex];
    const sig = sigIdx >= 0 ? signatories[sigIdx] : undefined;

    if (!sig || !sig.id) {
      setSignRequestMsg((prev) => ({
        ...prev,
        [taskId]: 'Choose a signatory for this task first.',
      }));
      return;
    }
    if (sig.status !== 'VERIFIED') {
      setSignRequestMsg((prev) => ({
        ...prev,
        [taskId]:
          'This signatory is not verified yet — send the verification link first (Signatory Information, above), and ask them to complete it.',
      }));
      return;
    }

    setSignRequestBusy((prev) => ({ ...prev, [taskId]: true }));
    try {
      await apiCreateSignRequest({
        logbookId,
        signatoryId: sig.id,
        tasks: [{ taskId }],
      });
      setSignRequestMsg((prev) => ({
        ...prev,
        [taskId]: `Signature request sent to ${sig.name || sig.email || 'the signatory'}. The task will show as Signed once they sign through the emailed link.`,
      }));
      await refreshSignedTasks();
    } catch (e: any) {
      setSignRequestMsg((prev) => ({
        ...prev,
        [taskId]: e?.message || 'Failed to send the signature request.',
      }));
    } finally {
      setSignRequestBusy((prev) => ({ ...prev, [taskId]: false }));
    }
  };

  const updateSignatory = (index: number, patch: Partial<Signatory>) => {
    setSignatories((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  };

  const saveSignatoryRow = async (idx: number) => {
    // Sem passe, os campos de signatário estão disabled e esta função
    // não é chamada; se for, devolve a linha local sem tocar na API
    // (o servidor recusaria com 403 de qualquer forma).
    if (featuresLocked) return signatories[idx];
    const s = signatories[idx];
    const payload = {
      logbookId,
      slotNumber: idx + 1,
      name: s.name,
      email: s.email,
      licenceNumber: s.licenceNumber,
      initials: s.initials,
      dateSigned: s.dateSigned,
      // NOTE: signatureSvg/status are not editable here; signatory provides signature via verification flow
    };
    const saved = await apiUpsertSignatory(payload);
    updateSignatory(idx, saved.signatory);
    return saved.signatory;
  };

  const signatoryOptions = useMemo(() => {
    return signatories
      .map((s, idx) => ({ idx, ...s }))
      .filter(
        (s) =>
          (s.name?.trim() ?? '') !== '' || (s.initials?.trim() ?? '') !== '',
      )
      .map((s) => ({
        value: s.idx,
        label: `${s.idx + 1} — ${
          s.initials?.trim()
            ? s.initials.trim()
            : s.name?.trim() || 'Signatory'
        }`,
      }));
  }, [signatories]);

  const handleSelectSignatory = (rowIndex: number, signIdx: number) => {
    setSelectedSignatoryIndex((prev) => {
      const next = [...prev];
      next[rowIndex] = signIdx;
      return next;
    });

    const autoInitials =
      signIdx >= 0 ? (signatories[signIdx]?.initials ?? '').trim() : '';
    if (autoInitials && !initialsField[rowIndex]) {
      setInitialsField((prev) => {
        const next = [...prev];
        next[rowIndex] = autoInitials;
        return next;
      });
    }
  };

  const addCertifiedCopies = (signatoryIndex: number, files: FileList | null) => {
    if (!files || files.length === 0) return;

    const imageFiles = Array.from(files).filter((f) =>
      /^image\/(png|jpe?g|webp)$/i.test(f.type),
    );

    const toAdd: SignatoryCopyFile[] = imageFiles.map((file) => ({
      signatoryIndex,
      file,
      url: URL.createObjectURL(file),
    }));

    setCopies((prev) => [...prev, ...toAdd]);
  };

  const removeCopy = (copyIndex: number) => {
    setCopies((prev) => {
      const target = prev[copyIndex];
      if (target?.url) URL.revokeObjectURL(target.url);
      return prev.filter((_, i) => i !== copyIndex);
    });
  };

  const copiesBySignatory = useMemo(() => {
    const map = new Map<number, SignatoryCopyFile[]>();
    copies.forEach((c) => {
      const arr = map.get(c.signatoryIndex) ?? [];
      arr.push(c);
      map.set(c.signatoryIndex, arr);
    });
    return map;
  }, [copies]);

  const btnBase = 'px-2 py-[2px] text-[10px] rounded border transition-colors';
  const btnInactive = 'border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]';
  const btnActive = 'border-[#0b1e3a] bg-[#0b1e3a] font-semibold text-white';
  const btnDisabled =
    'border-[#d7dee8] bg-[#f7f8fa] text-gray-400 cursor-not-allowed';

  const uploadBtn =
    'inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-white px-3 py-1 font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa] text-[11px] cursor-pointer';

  const licenceSubtitle =
    licenceType === 'M'
      ? 'Airplane & Helicopter'
      : licenceType === 'E'
        ? 'Avionics'
        : licenceType === 'S'
          ? 'Structures'
          : licenceType === 'B'
            ? 'Balloon'
            : licenceType === 'A'
              ? 'Line Maintenance Mechanic'
              : licenceType === 'B1'
                ? 'Mechanical'
                : licenceType === 'B2'
                  ? 'Avionics'
                  : 'Piston Aeroplanes — non-pressurised, up to 2 000 kg MTOM';

  // Header for content pages (not shown on covers)
  const PrintContentHeader = () => (
    <div className="print-only border border-black px-3 py-2 mb-2">
      <div className="flex items-center justify-between text-[11px]">
        <div>
          <span className="font-semibold">Applicant name:</span>{' '}
          <span>{applicantName || '—'}</span>
        </div>
        <div>
          <span className="font-semibold">File Number:</span>{' '}
          <span>{fileNumber || '—'}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="logbook-print-outer p-4 md:p-8 flex justify-center">
      {featuresLocked && (
        <>
          {/* Sem passe, nem o Ctrl+P imprime o logbook: a folha
              inteira some na media print e só o aviso aparece. */}
          <style>{`
            @media print {
              .logbook-root {
                display: none !important;
              }
            }
          `}</style>
          {/* NOTA (22/dez/2026): este bloco usa <style> simples, NÃO
              <style jsx global> — um segundo styled-jsx no mesmo
              componente (o bloco principal dentro de .logbook-root)
              faz o compilador falhar com "Detected nested
              styled-jsx tag"; foi isso que derrubou o deploy da
              Vercel do commit dc89c7d. O CSS é global na mesma:
              efeito idêntico, sem styled-jsx. */}
          <div className="print-only border border-black px-3 py-2 text-[11px]">
            Printing is included with a pass (or the standalone Logbook
            plan). On the free tier, your entries stay recorded in the
            app — open this logbook on screen any time.
          </div>
        </>
      )}
      <div className="logbook-root w-full max-w-5xl bg-white text-[11px] leading-snug border border-black">
        <style jsx global>{`
          @media print {
            .screen-only {
              display: none !important;
            }
            .print-only {
              display: block !important;
            }
            .break-after-page {
              break-after: page;
              page-break-after: always;
            }
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            /* IMPRESSÃO = DOCUMENTO, NÃO A PÁGINA (dono,
               22/dez/2026): ao imprimir o logbook sai só o
               documento (folha de rosto + folhas do logbook) — a
               moldura da app (header global, zona da barra
               lateral, separadores) fica fora, os contentores da
               app perdem largura máxima e enchimento, nenhuma
               linha é cortada a meio, os cabeçalhos das tabelas
               repetem em cada página e os campos viram linhas de
               documento. As regras com :has(.logbook-root) só
               valem com o logbook na página. */
            body:has(.logbook-root) header,
            body:has(.logbook-root) [data-slot="separator-root"] {
              display: none !important;
            }
            /* O cabeçalho da secção (AppShellHeader: voltar +
               título da secção) NÃO é um <header> — é uma div;
               sem esta regra ele imprimia por cima da folha de
               rosto (verificação autenticada, 22/dez/2026). */
            body:has(.logbook-root) .app-shell-header {
              display: none !important;
            }
            body:has(.logbook-root) div:has(> div > main .logbook-root) {
              max-width: none !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            body:has(.logbook-root) div:has(> main .logbook-root) > div {
              display: none !important;
            }
            body:has(.logbook-root) main {
              margin: 0 !important;
              padding: 0 !important;
            }
            .logbook-print-outer {
              display: block !important;
              padding: 0 !important;
            }
            .logbook-root {
              max-width: none !important;
              width: 100% !important;
            }
            .logbook-root tr {
              break-inside: avoid;
              page-break-inside: avoid;
            }
            .logbook-root thead {
              display: table-header-group;
            }
            .logbook-root tfoot {
              display: table-footer-group;
            }
            .logbook-root input:not([type="checkbox"]):not([type="radio"]),
            .logbook-root textarea,
            .logbook-root select {
              border: none !important;
              border-bottom: 1px solid #000 !important;
              background: transparent !important;
              -webkit-appearance: none;
              appearance: none;
            }
            .logbook-cover-band {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            @page {
              margin: 10mm;
            }
          }
          @media screen {
            .print-only {
              display: none;
            }
          }
        `}</style>

        {/* TOOLBAR (screen-only) */}
        <div className="screen-only sticky top-24 z-10 rounded-[20px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
          <div className="flex items-center justify-between px-3 py-2">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="rounded-full border border-white/40 px-3 py-1 font-semibold text-white transition hover:bg-white/10"
            >
              ← Return
            </button>

            <div className="flex items-center gap-2">
              {/* A licença da capa é a deste logbook — leitura,
                  não escolha (ver ownLicenceType). */}
              <span
                className="rounded-full border border-white/40 bg-[#0b1e3a] px-3 py-1 font-semibold text-white"
                title="Licence type (cover) — the licence of this logbook"
              >
                {licenceType}
              </span>

              <button
                type="button"
                onClick={expandAll}
                className="rounded-full border border-white/40 px-3 py-1 font-semibold text-white transition hover:bg-white/10"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-full border border-white/40 px-3 py-1 font-semibold text-white transition hover:bg-white/10"
              >
                Collapse all
              </button>
              {featuresLocked ? (
                <Link
                  href={licenceUnlockHref(licenceKey)}
                  className="rounded-full border border-white/40 px-3 py-1 font-semibold text-slate-300 transition hover:bg-white/10"
                  title="Printing is included with a pass"
                >
                  Print logbook — with a pass
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full bg-amber-500 px-3 py-1 font-bold text-[#0b1e3a] transition hover:bg-amber-400"
                >
                  Print logbook
                </button>
              )}
            </div>
          </div>

          {/* Progress bar (screen-only) */}
          <div className="px-3 pb-2">
            {isEasa ? (
              <>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                  <div>
                    Appendix II coverage: <strong>{easaCoveredCount}</strong>{' '}
                    tasks recorded · of <strong>{totalApplicable}</strong>{' '}
                    applicable
                  </div>
                  <div>
                    <strong>{easaCoveragePercent}%</strong>
                  </div>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${easaCoveragePercent}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] font-normal normal-case tracking-normal text-slate-300">
                  Guidance only: AMC 66.A.30 looks for a representative
                  cross-section of the Appendix II tasks relevant to your
                  category — a 50% cross-section is the reference in the
                  AMC. Countersigned: <strong>{signedCount}</strong>{' '}
                  (verified)
                  {localSignedCount > 0 && (
                    <>
                      {' '}
                      · <strong>{localSignedCount}</strong> local — not
                      verified
                    </>
                  )}
                  . Your competent authority confirms what counts — this
                  meter does not promise acceptance.
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                  <div>
                    Progress: <strong>{signedCount}</strong> signed off
                    (verified)
                    {localSignedCount > 0 && (
                      <>
                        {' '}
                        · <strong>{localSignedCount}</strong> local — not
                        verified
                      </>
                    )}{' '}
                    · of <strong>{totalApplicable}</strong> applicable
                  </div>
                  <div>
                    <strong>{progressPercent}%</strong>
                  </div>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* COVER (PRINT ONLY) — folha de rosto Hangar 101 (dono,
            22/dez/2026): página 1 do documento, com a identidade da
            casa (marinho/âmbar, nome e logótipo), o título do
            logbook e o nome do candidato.
            Altura da folha: 250mm — cabe na área imprimível com a
            margem @page de 10mm TANTO em Letter (259,4mm úteis;
            papel da verificação de 22/dez) como em A4 (277mm). Os
            1050px antigos (~277,8mm) passavam a área do Letter e o
            rodapé da capa caía sozinho na página 2, empurrando o
            corpo para a 3. */}
        <div className="print-only break-after-page">
          <div className="border-2 border-[#0b1e3a] min-h-[250mm] relative overflow-hidden flex flex-col">
            <div className="logbook-cover-band bg-[#0b1e3a] text-white px-10 py-8 flex items-center gap-4">
              <div className="rounded-xl bg-white p-2 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_SRC} alt="" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <div className="text-[32px] font-black tracking-wide leading-none">
                  HANGAR 101
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.3em] text-amber-400">
                  Aircraft Maintenance Training
                </div>
              </div>
            </div>
            <div className="logbook-cover-band h-2 bg-amber-500" />

            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ transform: 'rotate(-25deg)' }}
            >
              <div className="text-[110px] font-black tracking-widest opacity-10">
                HANGAR 101
              </div>
            </div>

            <div className="relative flex-1 flex flex-col items-center justify-center px-10 text-center">
              <div className="text-[14px] font-semibold">
                {isEasa
                  ? 'EASA Part-66 — Practical Experience Logbook'
                  : 'Transport Canada – Maintenance Task Log'}
              </div>

              <div className="text-[46px] font-black mt-3">LOGBOOK</div>

              <div className="mt-3 text-[16px]">
                {isEasa ? 'Category' : 'Licence'}:{' '}
                <span className="font-semibold">{licenceType}</span>{' '}
                <span className="text-gray-700">— {licenceSubtitle}</span>
              </div>

              <div className="mt-12 w-full max-w-md text-left text-[13px]">
                <div className="border-b border-black pb-1">
                  <span className="font-semibold">Applicant name:</span>{' '}
                  {applicantName || '—'}
                </div>
                <div className="border-b border-black pb-1 mt-4">
                  <span className="font-semibold">File Number:</span>{' '}
                  {fileNumber || '—'}
                </div>
              </div>

              <div className="mt-10 text-[12px] text-gray-700">
                Generated on {generatedDate}
              </div>
            </div>

            <div className="relative px-10 pb-8 text-[11px] text-gray-700 text-center">
              Hangar 101 — Logbook Module (Print edition)
            </div>
          </div>
        </div>

        {/* From here on: content pages show applicant/file */}
        <PrintContentHeader />

        {/* Applicant name / File number */}
        <table className="w-full border-b border-black border-collapse">
          <tbody>
            <tr>
              <td className="border-r border-black px-2 py-1 font-semibold w-3/4">
                Applicant name
                <div className="mt-1">
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full h-6 border border-gray-300 bg-[#f7f8fa]"
                  />
                </div>
              </td>
              <td className="px-2 py-1 font-semibold">
                File Number
                <div className="mt-1">
                  <input
                    type="text"
                    value={fileNumber}
                    onChange={(e) => setFileNumber(e.target.value)}
                    className="w-full h-6 border border-gray-300 bg-[#f7f8fa]"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Instructions */}
        <div className="px-2 py-2 border-b border-black">
          <div className="font-semibold mb-1">Instructions</div>
          {isEasa ? (
            <>
              <p>
                This logbook records practical maintenance experience for an
                EASA Part-66 aircraft maintenance licence (point 66.A.30 of
                Part-66). The task list below is Appendix II to AMC to
                Part-66 — “Aircraft Type Practical Experience and
                On-the-Job Training — List of Tasks”, Section A (aeroplanes
                and helicopters), the list the Acceptable Means of
                Compliance point to for demonstrating basic practical
                experience. The task-type letters shown next to each task
                (LOC, INS, FOT, SGH, R/I, MEL, TS) are a study aid added by
                Hangar 101 from the task wording, using the Appendix II/III
                glossary — they are not part of the official list.
              </p>
              <p className="mt-1">
                Experience must be gained on aircraft in operation, under
                the supervision of certifying staff. Each task you record
                should be countersigned by the supervisor who oversaw the
                work — enter their details in the Signatory Information
                below and ask them to sign. Only record tasks you actually
                performed yourself; applicants cannot countersign their own
                tasks.
              </p>
              <p className="mt-1">
                The experience required by 66.A.30 depends on your category
                and background. Category A, B1.2, B1.4 and B3: 3 years of
                practical maintenance experience on operating aircraft (2
                years for a skilled worker in another technical trade; 1
                year after completing a basic training course approved under
                Part-147). Category B1.1, B1.3 and B2: 5 years (3 years for
                a skilled worker; 2 years after an approved Part-147 basic
                course). In every case at least 1 year must be recent
                experience, and the experience must have been gained within
                the 10 years before the application. AMC 66.A.30 looks for
                a representative cross-section of the Appendix II tasks
                relevant to the category — a 50% cross-section is the
                reference given in the AMC.
              </p>
              <p className="mt-1">
                There is no single European logbook format: Part-66 licences
                are issued by the competent authority of an EU Member State,
                and that authority confirms the format it accepts. This
                logbook carries the data items the authorities commonly ask
                for — date, organisation, aircraft type and registration,
                task, maintenance-data reference and the supervisor’s
                countersignature — so confirm with your authority before
                you submit it. The coverage meter in the app is guidance
                only; it does not promise acceptance.
              </p>
              <p className="mt-1">
                Each signatory is required to complete the information below
                (limit of 15 signatories):
              </p>
            </>
          ) : (
            <>
              <p>
                The Maintenance Task List below is based on paragraph 566.03(4)(e) and
                Appendix B of Chapter 566 of the Airworthiness. Applicants utilizing
                this document, including persons authorized to certify the completion
                of tasks, should be familiar with these requirements to properly
                complete this document as a means for an applicant to establish proof
                of skill.
              </p>
              <p className="mt-1">
                Applicants cannot sign for their own maintenance tasks regardless of
                whether they hold a rating, foreign licence, or authority within an
                organization to sign a maintenance release or equivalent release.
              </p>
              <p className="mt-1">
                Only tasks completed which have been subject to a maintenance release
                or equivalent are acceptable. Tasks completed are to be initialled by
                the holder of an AME licence or equivalent person attesting to its
                completion by the applicant, and that the person has observed the work
                to the extent necessary and confirm that the applicant has completed
                the tasks in accordance with the standards of airworthiness.
              </p>
              <p className="mt-1">
                The applicant is responsible to ensure that the tasks performed are
                applicable to the rating sought and to the aircraft, systems or
                components for which the experience is being claimed.
              </p>
              <p className="mt-1">
                Where a maintenance task has been initialled by a foreign AME licence
                holder or by an equivalent person holding an authority such as a Shop
                Certification Authority (SCA), the applicant is to provide certified
                true copies of the person’s foreign licence or authority along with
                this document for review.
              </p>
              <p className="mt-1">
                Each signatory is required to complete the information below (limit of
                15 signatories):
              </p>
            </>
          )}
        </div>

        {/* Signatory title — accordion header (house pattern:
            header-button + aria-expanded + chevron that rotates 180°).
            The chevron is screen-only; in print the table is always
            expanded (beforeprint hook), so the printed form is whole. */}
        <div className="px-2 pt-2 border-b border-black">
          <button
            type="button"
            onClick={() => setSignatoriesExpanded((v) => !v)}
            aria-expanded={signatoriesExpanded}
            className="flex w-full items-center justify-between gap-2 pb-1 text-left"
          >
            <span className="font-semibold">Signatory Information</span>
            <span className="screen-only">
              <ChevronDown
                className={cx(
                  'h-4 w-4 shrink-0 text-gray-600 transition-transform',
                  signatoriesExpanded && 'rotate-180',
                )}
              />
            </span>
          </button>
        </div>

        {/* Cadeado do passe (12/dez/2026): sem as funções do logbook,
            a tabela de signatários é só de leitura e o aviso aponta
            pro passe — mesmo estilo do painel do EntitlementGuard. */}
        {featuresLocked && (
          <div className="screen-only px-2 py-2 border-b border-black bg-amber-50 text-gray-800">
            <strong>Signatories are included with a pass.</strong> On
            the free tier you can record your tasks below — your
            entries stay saved here. Adding the mechanic who will sign
            for you, and requesting signatures, unlocks with any pass
            for this licence (or the standalone Logbook plan).{' '}
            <Link
              href={licenceUnlockHref(licenceKey)}
              className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
            >
              See the pass that unlocks this module
            </Link>
          </div>
        )}

        {/* Signatory table */}
        {signatoriesExpanded && (
        <table className="w-full border-b border-black border-collapse">
          <thead>
            <tr className="bg-[#0b1e3a] uppercase text-white print:bg-transparent print:text-black">
              <th className="border-t border-b border-black px-1 py-1 w-[5%]">
                #
              </th>
              <th className="border-t border-b border-l border-black px-1 py-1 text-left">
                Name (print)
              </th>
              <th className="border-t border-b border-l border-black px-1 py-1 text-left w-[22%]">
                Licence or Authority Number
              </th>
              <th className="border-t border-b border-l border-black px-1 py-1 text-left w-[10%]">
                Initials
              </th>
              <th className="border-t border-b border-l border-black px-1 py-1 text-left w-[23%]">
                Signature
              </th>
              <th className="border-t border-b border-l border-black px-1 py-1 text-left w-[15%]">
                Date (yyyy-mm-dd)
              </th>
            </tr>
          </thead>

          <tbody>
            {signatoryRows.map((idx) => {
              const items = copiesBySignatory.get(idx) ?? [];
              const s = signatories[idx];

              return (
                <tr key={idx}>
                  <td className="border-t border-black px-1 py-1 text-center">
                    {idx + 1}
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="text"
                      value={s.name}
                      disabled={featuresLocked}
                      onChange={(e) =>
                        updateSignatory(idx, { name: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {
                          // ignore
                        }
                      }}
                      className="w-full h-6 border border-gray-300 bg-[#f7f8fa] disabled:bg-gray-200 disabled:text-gray-500"
                    />

                    {/* UI-only: email + verify */}
                    <div className="screen-only mt-1 flex items-center gap-2">
                      <input
                        type="email"
                        value={s.email}
                        disabled={featuresLocked}
                        onChange={(e) =>
                          updateSignatory(idx, { email: e.target.value })
                        }
                        onBlur={async () => {
                          try {
                            await saveSignatoryRow(idx);
                          } catch {}
                        }}
                        placeholder="Email (for verification)"
                        className="flex-1 h-6 border border-gray-300 rounded px-2 text-[10px]"
                      />

                      <button
                        type="button"
                        disabled={featuresLocked}
                        onClick={async () => {
                          try {
                            const saved = await saveSignatoryRow(idx);

                            if (!saved?.email?.trim()) {
                              alert('Email missing');
                              return;
                            }

                            await apiSendVerify(saved.id);

                            updateSignatory(idx, { status: 'PENDING' });
                          } catch (e: any) {
                            alert(e?.message || 'Failed to send email');
                          }
                        }}
                        className={cx(
                          'px-2 py-[2px] rounded border text-[10px]',
                          s.status === 'VERIFIED'
                            ? 'border-green-600 bg-green-50 text-green-700'
                            : s.status === 'PENDING'
                              ? 'border-amber-600 bg-amber-50 text-amber-700'
                              : 'border-gray-300 bg-white hover:bg-gray-100',
                        )}
                        title="Send verification link to signatory"
                      >
                        {s.status === 'VERIFIED'
                          ? 'Verified'
                          : s.status === 'PENDING'
                            ? 'Pending'
                            : 'Verify (email)'}
                      </button>

                      <span
                        className={cx(
                          'text-[10px] px-2 py-[1px] rounded border',
                          s.status === 'VERIFIED'
                            ? 'border-green-300 text-green-700 bg-green-50'
                            : s.status === 'PENDING'
                              ? 'border-amber-300 text-amber-700 bg-amber-50'
                              : 'border-gray-300 text-gray-600 bg-gray-50',
                        )}
                        title="Signatory status"
                      >
                        {s.status}
                      </span>
                    </div>

                    {/* Supporting docs upload — parte da gestão de
                        signatários: some sem passe (12/dez/2026). */}
                    {!featuresLocked && (
                    <div className="screen-only mt-2">
                      <label
                        className={uploadBtn}
                        title="Upload supporting documentation (images)"
                      >
                        <span className="font-semibold">Upload</span>
                        <span className="text-gray-600">(supporting docs)</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            addCertifiedCopies(idx, e.target.files);
                            e.currentTarget.value = '';
                          }}
                          className="hidden"
                        />
                      </label>

                      {items.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {items.map((c, i) => {
                            const globalIndex = copies.findIndex((x) => x === c);
                            return (
                              <div
                                key={`${c.file.name}-${i}`}
                                className="flex items-center justify-between gap-2 p-1 border border-gray-200 rounded"
                              >
                                <span className="text-[10px] text-gray-700 truncate">
                                  {c.file.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removeCopy(globalIndex)}
                                  className="px-2 py-[1px] rounded border border-gray-300 text-[10px] hover:bg-gray-100"
                                >
                                  Remove
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    )}
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="text"
                      value={s.licenceNumber}
                      disabled={featuresLocked}
                      onChange={(e) =>
                        updateSignatory(idx, { licenceNumber: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-[#f7f8fa] disabled:bg-gray-200 disabled:text-gray-500"
                    />
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="text"
                      value={s.initials}
                      disabled={featuresLocked}
                      onChange={(e) =>
                        updateSignatory(idx, { initials: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-[#f7f8fa] disabled:bg-gray-200 disabled:text-gray-500"
                    />
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    {/* Signature preview (prints). CRIT-4 containment
                        (Block 0, 4 Dec 2026): the stored signatory SVG is
                        rendered as an <img> data URI — the pattern already
                        used in sign-client.tsx / SignaturePad.tsx. An SVG
                        loaded as <img> cannot run script or handlers, so
                        even already-stored SVGs are neutralised. Never go
                        back to dangerouslySetInnerHTML for stored SVGs. */}
                    <div className="w-full min-h-[24px] border border-gray-300 bg-[#f7f8fa] flex items-center">
                      {s.signatureSvg ? (
                        <div
                          className="w-full h-[24px] overflow-hidden"
                          style={{ padding: '2px' }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            alt=""
                            className="block h-full w-full object-contain"
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(s.signatureSvg)}`}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-[24px]" />
                      )}
                    </div>

                    <div className="screen-only mt-1 text-[10px] text-gray-500">
                      Signature appears after verification.
                    </div>
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="date"
                      value={s.dateSigned}
                      disabled={featuresLocked}
                      onChange={(e) =>
                        updateSignatory(idx, { dateSigned: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-[#f7f8fa] text-[10px] disabled:bg-gray-200 disabled:text-gray-500"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        )}

        {/* Supporting documentation (PRINT ONLY) */}
        <div className="print-only px-2 pt-3">
          {signatoryRows.map((idx) => {
            const items = copiesBySignatory.get(idx) ?? [];
            if (items.length === 0) return null;

            return (
              <div key={`support-${idx}`} className="break-after-page">
                <PrintContentHeader />
                <div className="font-semibold mb-2">
                  Supporting documentation — Signatory #{idx + 1}
                </div>

                {items.map((c, i) => (
                  <div key={`${c.file.name}-${i}`} className="break-after-page">
                    <div className="text-[10px] mb-1">{c.file.name}</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.url}
                      alt={c.file.name}
                      className="w-full border border-black"
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Instructions to complete */}
        <div className="px-2 py-2 border-b border-black">
          <div className="font-semibold mb-1">
            Instructions to complete the maintenance task list:
          </div>
          {isEasa ? (
            <ul className="list-disc pl-5">
              <li>
                <strong>Date completed</strong> – year, month, day, e.g., YYYY-MM-DD.
              </li>
              <li>
                <strong>Organisation</strong> – the approved maintenance
                organisation (Part-145 / Part-147) where the task was
                performed.
              </li>
              <li>
                <strong>Aircraft type</strong> – model based on aircraft Type Certificate
                Data Sheet (TCDS).
              </li>
              <li>
                <strong>Component</strong> – e.g., starter generator.
              </li>
              <li>
                <strong>Aircraft registration</strong> – aircraft marks e.g., D-ABCD.
              </li>
              <li>
                <strong>Component serial number</strong> – serial number from the
                component data plate.
              </li>
              <li>
                <strong>Reference</strong> – the maintenance data used for the
                task (AMM / IPC / SRM chapter or task number, work order…).
              </li>
              <li>
                <strong>Initials of supervising certifying staff</strong> –
                initials of a person listed in the signatory table.
              </li>
            </ul>
          ) : (
            <ul className="list-disc pl-5">
              <li>
                <strong>Date completed</strong> – year, month, day, e.g., YYYY-MM-DD.
              </li>
              <li>
                <strong>Aircraft type</strong> – model based on aircraft Type Certificate
                Data Sheet (TCDS).
              </li>
              <li>
                <strong>Component</strong> – e.g., starter generator.
              </li>
              <li>
                <strong>Aircraft registration</strong> – aircraft marks e.g., C-GCFJ.
              </li>
              <li>
                <strong>Component serial number</strong> – serial number from the
                component data plate.
              </li>
              <li>
                <strong>Initials of AME or equivalent person</strong> – initials of a
                person listed in signatory table.
              </li>
            </ul>
          )}
        </div>

        {/* Maintenance Task Log */}
        <div className="px-2 pt-2">
          <div className="font-semibold mb-1">
            {isEasa
              ? 'PRACTICAL EXPERIENCE TASK LIST — APPENDIX II TO AMC TO PART-66'
              : 'MAINTENANCE TASK LIST'}
          </div>
        </div>

        <table className="w-full border-t border-black border-collapse">
          <thead>
            <tr className="bg-[#0b1e3a] uppercase text-white print:bg-transparent print:text-black">
              <th className="border-b border-black px-2 py-1 w-[10%]">ATA</th>
              <th className="border-b border-l border-black px-2 py-1 text-left">
                Maintenance Tasks
              </th>
              <th className="border-b border-l border-black px-2 py-1 w-[14%]">
                Date Completed
              </th>
              <th className="border-b border-l border-black px-2 py-1 w-[18%]">
                Aircraft Type or Component
              </th>
              <th className="border-b border-l border-black px-2 py-1 w-[22%]">
                Aircraft Registration or Component Serial Number
              </th>
              {isEasa && (
                <>
                  <th className="border-b border-l border-black px-2 py-1 w-[13%]">
                    Organisation
                  </th>
                  <th className="border-b border-l border-black px-2 py-1 w-[13%]">
                    Reference (AMM/IPC/SRM)
                  </th>
                </>
              )}
              <th className="border-b border-l border-black px-2 py-1 w-[16%]">
                {isEasa
                  ? 'Initials of supervising certifying staff'
                  : 'Initials of AME or equivalent person'}
              </th>
            </tr>
          </thead>

          <tbody>
            {TASK_GROUPS.map((group, groupIndex) => {
              const isExpanded = expandedGroups[groupIndex];
              const start = GROUP_RANGES[groupIndex]?.start ?? 0;
              // Section divider before the S-rating specific tasks
              // (Appendix B – Part 1, second part of the S logbook).
              const isFirstSGroup =
                group.key.startsWith('s-') &&
                (groupIndex === 0 ||
                  !TASK_GROUPS[groupIndex - 1].key.startsWith('s-'));

              return (
                <React.Fragment key={group.key}>
                  {isFirstSGroup && (
                    <tr>
                      <td
                        colSpan={isEasa ? 8 : 6}
                        className="border-t border-black bg-[#e7e2d4] px-2 py-1 font-semibold"
                      >
                        SPECIFIC TASKS ASSOCIATED WITH THE S RATING
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td
                      className={cx(
                        'border-t border-black px-2 font-semibold align-middle cursor-pointer select-none',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                      onClick={() => toggleGroup(groupIndex)}
                    >
                      <div
                        className={cx(
                          'relative pr-10',
                          isExpanded ? 'leading-snug' : 'leading-tight',
                        )}
                      >
                        {group.ata ? <div>ATA {group.ata}</div> : null}
                        <div
                          className={cx(
                            'font-normal',
                            isExpanded ? 'text-[11px]' : 'text-[10px]',
                          )}
                        >
                          {group.title}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleGroup(groupIndex);
                          }}
                          className="screen-only absolute right-0 top-1/2 -translate-y-1/2 w-9 h-8 rounded border border-gray-300 text-lg leading-none hover:bg-gray-100"
                          aria-label={isExpanded ? 'Collapse ATA' : 'Expand ATA'}
                        >
                          {isExpanded ? '−' : '+'}
                        </button>
                      </div>
                    </td>

                    <td
                      className={cx(
                        'border-t border-l border-black px-2',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                    >
                      {isExpanded && (
                        <div className="screen-only flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => undoGroupNA(groupIndex)}
                            className={cx(btnBase, btnInactive)}
                          >
                            Reset N/A
                          </button>
                          <button
                            type="button"
                            onClick={() => markGroupNA(groupIndex)}
                            className={cx(btnBase, btnInactive)}
                          >
                            N/A Chapter
                          </button>
                        </div>
                      )}
                    </td>

                    <td
                      className={cx(
                        'border-t border-l border-black px-2',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                    />
                    <td
                      className={cx(
                        'border-t border-l border-black px-2',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                    />
                    <td
                      className={cx(
                        'border-t border-l border-black px-2',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                    />
                    <td
                      className={cx(
                        'border-t border-l border-black px-2',
                        isExpanded ? 'py-2' : 'py-1',
                      )}
                    />
                    {isEasa && (
                      <>
                        <td
                          className={cx(
                            'border-t border-l border-black px-2',
                            isExpanded ? 'py-2' : 'py-1',
                          )}
                        />
                        <td
                          className={cx(
                            'border-t border-l border-black px-2',
                            isExpanded ? 'py-2' : 'py-1',
                          )}
                        />
                      </>
                    )}
                  </tr>

                  {isExpanded &&
                    group.tasks.map((task, index) => {
                      const rowIndex = start + index;
                      const status = taskStatus[rowIndex];
                      const taskId = task.id;

                      // CRIT-3 Block 3: the DERIVED state wins. An
                      // audited-signed row is locked by the AuditEvent,
                      // independent of the local status value.
                      const audited = auditedSigned.get(taskId);
                      const isAuditedSigned = !!audited;
                      const locked = isAuditedSigned || isRowLocked(status);

                      const signActive = isAuditedSigned || status === 'signed';
                      const naActive = status === 'na';

                      const isLegacySigned = status === 'signed' && !isAuditedSigned;
                      const isPendingRequest =
                        !isAuditedSigned && pendingSignRequests.has(taskId);

                      const signedIdx = signedBySignatoryIndex[rowIndex];
                      const signedSigSvg =
                        signedIdx >= 0
                          ? signatories[signedIdx]?.signatureSvg ?? ''
                          : '';
                      // The audited signatory is identified by DB id
                      // (from the TASKS_SIGNED event), not by position.
                      const auditedSigSvg = audited
                        ? (signatories.find((s) => s.id === audited.signatoryId)
                            ?.signatureSvg ?? '')
                        : '';

                      // "Request signature" availability: a selected
                      // signatory whose DB record exists (the server
                      // enforces VERIFIED + signature on file anyway).
                      const reqSelIdx = selectedSignatoryIndex[rowIndex];
                      const reqSigIdx =
                        reqSelIdx >= 0 ? reqSelIdx : signedIdx;
                      const canRequest =
                        !isAuditedSigned &&
                        reqSigIdx >= 0 &&
                        !!(signatories[reqSigIdx]?.id ?? '');
                      const requestBusy = !!signRequestBusy[taskId];
                      const requestMsg = signRequestMsg[taskId];

                      return (
                        <tr key={task.id}>
                          <td className="border-t border-black px-2 py-1" />

                          <td className="border-t border-l border-black px-2 py-1">
                            <div className="flex items-start justify-between gap-2">
                              <span>
                                • {task.text}
                                {task.types && task.types.length > 0 && (
                                  <span className="ml-2 text-[9px] font-semibold uppercase tracking-wide text-gray-500">
                                    {task.types.join(' · ')}
                                  </span>
                                )}
                              </span>
                              <span className="screen-only text-[10px] text-gray-500">
                                {getRowStatusLabel(rowIndex)}
                              </span>
                            </div>
                          </td>

                          <td className="border-t border-l border-black px-1 py-1">
                            <input
                              type="date"
                              value={dateCompleted[rowIndex]}
                              onChange={(e) =>
                                setDateCompleted((prev) => {
                                  const next = [...prev];
                                  next[rowIndex] = e.target.value;
                                  return next;
                                })
                              }
                              disabled={locked}
                              className={cx(
                                'w-full h-6 border border-gray-300 bg-[#f7f8fa] text-[10px]',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />
                          </td>

                          <td className="border-t border-l border-black px-1 py-1">
                            <input
                              type="text"
                              value={aircraftOrComponent[rowIndex]}
                              onChange={(e) =>
                                setAircraftOrComponent((prev) => {
                                  const next = [...prev];
                                  next[rowIndex] = e.target.value;
                                  return next;
                                })
                              }
                              readOnly={locked}
                              className={cx(
                                'w-full h-6 border border-gray-300 bg-[#f7f8fa]',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />
                          </td>

                          <td className="border-t border-l border-black px-1 py-1">
                            <input
                              type="text"
                              value={regOrSerial[rowIndex]}
                              onChange={(e) =>
                                setRegOrSerial((prev) => {
                                  const next = [...prev];
                                  next[rowIndex] = e.target.value;
                                  return next;
                                })
                              }
                              readOnly={locked}
                              className={cx(
                                'w-full h-6 border border-gray-300 bg-[#f7f8fa]',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />
                          </td>

                          {isEasa && (
                            <>
                              <td className="border-t border-l border-black px-1 py-1">
                                <input
                                  type="text"
                                  value={organisation[rowIndex]}
                                  onChange={(e) =>
                                    setOrganisation((prev) => {
                                      const next = [...prev];
                                      next[rowIndex] = e.target.value;
                                      return next;
                                    })
                                  }
                                  readOnly={locked}
                                  className={cx(
                                    'w-full h-6 border border-gray-300 bg-[#f7f8fa]',
                                    locked && 'bg-gray-200 text-gray-700',
                                  )}
                                />
                              </td>

                              <td className="border-t border-l border-black px-1 py-1">
                                <input
                                  type="text"
                                  value={reference[rowIndex]}
                                  onChange={(e) =>
                                    setReference((prev) => {
                                      const next = [...prev];
                                      next[rowIndex] = e.target.value;
                                      return next;
                                    })
                                  }
                                  readOnly={locked}
                                  className={cx(
                                    'w-full h-6 border border-gray-300 bg-[#f7f8fa]',
                                    locked && 'bg-gray-200 text-gray-700',
                                  )}
                                />
                              </td>
                            </>
                          )}

                          {/* Initials + signature preview when signed */}
                          <td className="border-t border-l border-black px-1 py-1">
                            <input
                              type="text"
                              value={initialsField[rowIndex]}
                              onChange={(e) =>
                                setInitialsField((prev) => {
                                  const next = [...prev];
                                  next[rowIndex] = e.target.value;
                                  return next;
                                })
                              }
                              readOnly={locked}
                              className={cx(
                                'w-full h-6 border border-gray-300 bg-[#f7f8fa]',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />

                            {/* Audited signature (CRIT-3 Block 3): the
                                row is covered by a TASKS_SIGNED
                                AuditEvent, so the signatory's signature
                                shows on screen AND in print. The print
                                path reads this same derived state, never
                                the raw local blob. CRIT-4: stored SVG as
                                <img> data URI, never innerHTML. */}
                            {isAuditedSigned && auditedSigSvg && (
                              <div
                                className="mt-1 border border-gray-300 bg-white overflow-hidden"
                                style={{ padding: '2px' }}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  alt=""
                                  className="block h-10 w-full object-contain"
                                  src={`data:image/svg+xml;utf8,${encodeURIComponent(auditedSigSvg)}`}
                                />
                                <div className="text-[9px] text-gray-600">
                                  Signed
                                  {audited?.signedAt
                                    ? ` — ${audited.signedAt.slice(0, 10)}`
                                    : ''}
                                </div>
                              </div>
                            )}
                            {isAuditedSigned && !auditedSigSvg && (
                              <div className="mt-1 text-[9px] text-gray-600">
                                Signed
                                {audited?.signedAt
                                  ? ` — ${audited.signedAt.slice(0, 10)}`
                                  : ''}
                              </div>
                            )}

                            {/* Legacy local mark (no AuditEvent): the
                                signature image is screen-only — the row
                                must not PRINT as signed; in print only
                                the "not verified" seal appears. Use
                                "Request signature" below to regularize
                                it through the audited flow. */}
                            {isLegacySigned && signedSigSvg && (
                              <div
                                className="mt-1 border border-gray-300 bg-white overflow-hidden"
                                style={{ padding: '2px' }}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  alt=""
                                  className="screen-only block h-10 w-full object-contain"
                                  src={`data:image/svg+xml;utf8,${encodeURIComponent(signedSigSvg)}`}
                                />
                                <div className="text-[9px] text-gray-600">
                                  Local signature — not verified
                                </div>
                              </div>
                            )}

                            <div className="screen-only mt-1 flex flex-col gap-1">
                              <div className="flex gap-1">
                                {!featuresLocked && (
                                <select
                                  disabled={locked}
                                  className={cx(
                                    'flex-1 h-6 border border-gray-300 rounded text-[10px]',
                                    locked && 'bg-gray-100 text-gray-500',
                                  )}
                                  value={selectedSignatoryIndex[rowIndex] ?? -1}
                                  onChange={(e) =>
                                    handleSelectSignatory(
                                      rowIndex,
                                      Number(e.target.value),
                                    )
                                  }
                                >
                                  <option value={-1}>Choose signatory…</option>
                                  {signatoryOptions.map((o) => (
                                    <option key={o.value} value={o.value}>
                                      {o.label}
                                    </option>
                                  ))}
                                </select>
                                )}

                                {/* CRIT-3 full fix (Block 3, 4 Dec 2026):
                                    this button used to set the row status
                                    to 'signed' purely in local state — no
                                    network call, no AuditEvent (Block 0
                                    disabled it). It now sends a REAL
                                    signature request: the signatory signs
                                    through the emailed link, the server
                                    records TASKS_SIGNED, and only then
                                    does this row show as Signed. Nothing
                                    on this screen can mark a row signed.
                                    While a request is open the button
                                    becomes "Resend request" (a fresh
                                    request; older ones simply expire). */}
                                {!featuresLocked && (
                                <button
                                  type="button"
                                  disabled={!canRequest || requestBusy}
                                  onClick={() => void requestSignature(rowIndex)}
                                  title={
                                    isAuditedSigned
                                      ? 'This task is already signed (verified).'
                                      : canRequest
                                        ? 'Email this signatory a link to sign this task'
                                        : 'Choose a signatory for this task first'
                                  }
                                  className={cx(
                                    btnBase,
                                    signActive ? btnActive : btnInactive,
                                    (!canRequest || requestBusy) && btnDisabled,
                                  )}
                                >
                                  {requestBusy
                                    ? 'Sending…'
                                    : isPendingRequest
                                      ? 'Resend request'
                                      : 'Request signature'}
                                </button>
                                )}

                                <button
                                  type="button"
                                  disabled={isAuditedSigned || (locked && !naActive)}
                                  title={
                                    isAuditedSigned
                                      ? 'A verified signature cannot be marked N/A.'
                                      : undefined
                                  }
                                  onClick={() => {
                                    setSignedBySignatoryIndex((prev) => {
                                      const next = [...prev];
                                      next[rowIndex] = -1;
                                      return next;
                                    });
                                    setRowStatus(rowIndex, 'na');
                                  }}
                                  className={cx(
                                    btnBase,
                                    naActive ? btnActive : btnInactive,
                                    (isAuditedSigned || (locked && !naActive)) &&
                                      btnDisabled,
                                  )}
                                  aria-pressed={naActive}
                                >
                                  Mark N/A
                                </button>

                                <button
                                  type="button"
                                  disabled={isAuditedSigned}
                                  title={
                                    isAuditedSigned
                                      ? 'A verified signature cannot be undone here — revocation is not available.'
                                      : undefined
                                  }
                                  onClick={() => {
                                    setSignedBySignatoryIndex((prev) => {
                                      const next = [...prev];
                                      next[rowIndex] = -1;
                                      return next;
                                    });
                                    setRowStatus(rowIndex, 'pending');
                                  }}
                                  className={cx(
                                    btnBase,
                                    btnInactive,
                                    isAuditedSigned && btnDisabled,
                                  )}
                                >
                                  Undo
                                </button>
                              </div>

                              <div className="text-[10px] text-gray-500">
                                {featuresLocked
                                  ? 'Signature requests are included with a pass — on the free tier, record the task and its details here.'
                                  : 'Signing happens by request: choose a signatory and use “Request signature” — the signatory signs through the link emailed to them, and the task then shows as Signed here.'}
                              </div>

                              {isPendingRequest && (
                                <div className="text-[10px] text-amber-700">
                                  Awaiting signature — a request link is
                                  open for this task.
                                </div>
                              )}

                              {requestMsg && (
                                <div className="text-[10px] text-gray-700">
                                  {requestMsg}
                                </div>
                              )}

                              <div className="text-[10px] text-gray-500">
                                Status: {getRowStatusLabel(rowIndex)}
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>

        {/* BACK COVER (PRINT ONLY) — no Applicant/File.
            Mesma régua da folha de rosto: 250mm, para caber numa
            página em Letter e A4 (1050px fragmentava no fim). */}
        <div className="print-only">
          <div className="border border-black min-h-[250mm] p-10 relative flex flex-col">
            <div className="flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_SRC} alt="" className="w-80 max-h-80 object-contain opacity-90" />
            </div>

            <div className="text-center text-[11px] text-gray-600 mt-6">
              HANGAR 101 — Aircraft Maintenance Training
              <br />
              Logbook module · Generated on {generatedDate}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
