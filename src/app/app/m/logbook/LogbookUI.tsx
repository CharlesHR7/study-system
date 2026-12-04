'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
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

const LOGO_SRC = '/ame-one-logo.png'; // put in /public

const signatoryRows = Array.from({ length: 15 }, (_, i) => i);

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
  // The task list belongs to the logbook's route (M/E/S/Balloons), not
  // to the cover-letter selector: TC AWM 566 Appendix B – Part 1 gives
  // M and E the same 386-task ATA pool, S adds its 104 specific tasks
  // (490 total), and Balloons keeps the legacy list until the official
  // Part 2 text is retrieved. Data + IDs: src/lib/logbookTasks.ts.
  const TASK_GROUPS = useMemo(
    () => getLogbookTaskGroups(licenceKey),
    [licenceKey],
  );
  const GROUP_RANGES = useMemo(() => groupRanges(TASK_GROUPS), [TASK_GROUPS]);
  const TOTAL_ROWS = useMemo(() => countTasks(TASK_GROUPS), [TASK_GROUPS]);

  // The save effect must not run before the load effect has hydrated
  // state from localStorage (it would overwrite the saved blob with
  // the initial empty state).
  const hydratedRef = useRef(false);
  const [applicantName, setApplicantName] = useState('');
  const [fileNumber, setFileNumber] = useState('');

  // ✅ normalized licenceType for cover
  const [licenceType, setLicenceType] = useState<'M' | 'E' | 'S' | 'B'>('M');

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

  const [selectedSignatoryIndex, setSelectedSignatoryIndex] = useState<
    number[]
  >(() => Array(TOTAL_ROWS).fill(-1));
  const [signedBySignatoryIndex, setSignedBySignatoryIndex] = useState<
    number[]
  >(() => Array(TOTAL_ROWS).fill(-1));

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

  /** ---- Persistence (localStorage) ---- */
  useEffect(() => {
    // load
    try {
      const saved = localStorage.getItem(storageKey(logbookId, 'ui_v1'));
      if (saved) {
        const parsed = JSON.parse(saved);

        if (parsed?.applicantName !== undefined)
          setApplicantName(parsed.applicantName);
        if (parsed?.fileNumber !== undefined) setFileNumber(parsed.fileNumber);

        // ✅ allow loading older values safely
        if (parsed?.licenceType) {
          const t = String(parsed.licenceType).toUpperCase();
          if (t === 'M' || t === 'E' || t === 'S' || t === 'B') {
            setLicenceType(t as 'M' | 'E' | 'S' | 'B');
          } else if (t === 'M1/M2' || t === 'M1M2') {
            setLicenceType('M'); // previous value -> new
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
    selectedSignatoryIndex,
    signedBySignatoryIndex,
    expandedGroups,
    signatoriesExpanded,
  ]);

  useEffect(() => {
    // Printing always shows the FULL logbook: every ATA group and the
    // signatory table expand for print, whatever the screen state is.
    const onBeforePrint = () => {
      setExpandedGroups(TASK_GROUPS.map(() => true));
      setSignatoriesExpanded(true);
    };
    window.addEventListener('beforeprint', onBeforePrint);
    return () => window.removeEventListener('beforeprint', onBeforePrint);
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
      } catch {
        // if it fails, keep local state
      }
    })();
  }, [logbookId]);

  const totalApplicable = useMemo(
    () => taskStatus.filter((s) => s !== 'na').length,
    [taskStatus],
  );
  // CRIT-3 containment (Block 0, 4 Dec 2026): localSignedCount is the
  // number of rows carrying the LOCAL 'signed' mark. None of them is an
  // audited signature (no AuditEvent backs any row in this UI yet), so
  // the OFFICIAL signed count — the one progress is measured by — is 0
  // until the audited remote flow is wired into this screen (Block 3).
  // Legacy marks are kept and shown, but they do not count as signed.
  const localSignedCount = useMemo(
    () => taskStatus.filter((s) => s === 'signed').length,
    [taskStatus],
  );
  const signedCount = 0;
  const progressPercent =
    totalApplicable === 0
      ? 0
      : Math.round((signedCount / totalApplicable) * 100);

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
      prev.map((s, i) => (i >= start && i <= end ? 'na' : s)),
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
    // CRIT-3 containment (Block 0, 4 Dec 2026): a local 'signed' status
    // has NO AuditEvent behind it — this UI has no audited signature
    // state yet (that arrives with the "Pedir assinatura" wiring,
    // Block 3). Legacy locally-signed rows are therefore labelled for
    // what they are, never as plain "Signed".
    if (status === 'signed') return 'Local signature — not verified';
    if (status === 'na') return 'Marked N/A';
    return 'Pending';
  };

  const updateSignatory = (index: number, patch: Partial<Signatory>) => {
    setSignatories((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  };

  const saveSignatoryRow = async (idx: number) => {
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
  const btnInactive = 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100';
  const btnActive = 'border-gray-500 bg-gray-300 text-gray-900';
  const btnDisabled =
    'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed';

  const uploadBtn =
    'inline-flex items-center gap-2 px-3 py-1 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 text-[11px] cursor-pointer';

  const licenceSubtitle =
    licenceType === 'M'
      ? 'Airplane & Helicopter'
      : licenceType === 'E'
        ? 'Avionics'
        : licenceType === 'S'
          ? 'Structures'
          : 'Balloon';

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
    <div className="p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-5xl bg-white text-[11px] leading-snug border border-black">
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
          }
          @media screen {
            .print-only {
              display: none;
            }
          }
        `}</style>

        {/* TOOLBAR (screen-only) */}
        <div className="screen-only sticky top-24 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between px-3 py-2">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="px-3 py-1 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
            >
              ← Return
            </button>

            <div className="flex items-center gap-2">
              <select
                className="px-2 py-1 rounded border border-gray-300 bg-white text-gray-800"
                value={licenceType}
                onChange={(e) =>
                  setLicenceType(e.target.value as 'M' | 'E' | 'S' | 'B')
                }
                title="Licence type (cover)"
              >
                <option value="M">M</option>
                <option value="E">E</option>
                <option value="S">S</option>
                <option value="B">B</option>
              </select>

              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-1 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3 py-1 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
              >
                Collapse all
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1 rounded border border-gray-500 bg-gray-800 text-white hover:bg-gray-900"
              >
                Print logbook
              </button>
            </div>
          </div>

          {/* Progress bar (screen-only) */}
          <div className="px-3 pb-2">
            <div className="flex items-center justify-between text-[11px] text-gray-700">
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
            <div className="mt-1 h-2 w-full rounded bg-gray-200 overflow-hidden">
              <div
                className="h-full bg-gray-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* COVER (PRINT ONLY) — no Applicant/File */}
        <div className="print-only break-after-page">
          <div className="border border-black min-h-[1050px] p-10 relative overflow-hidden">
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ transform: 'rotate(-25deg)' }}
            >
              <div className="text-[120px] font-black tracking-widest opacity-10">
                AME ONE
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center mb-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_SRC} alt="" className="w-40 opacity-95" />
              </div>

              <div className="text-[14px] font-semibold text-center">
                Transport Canada – Maintenance Task Log
              </div>

              <div className="text-[42px] font-black mt-3 text-center">
                LOGBOOK
              </div>

              <div className="mt-3 text-[16px] text-center">
                Licence: <span className="font-semibold">{licenceType}</span>{' '}
                <span className="text-gray-700">— {licenceSubtitle}</span>
              </div>

              <div className="mt-10 text-center text-[12px] text-gray-700">
                Generated on {generatedDate}
              </div>

              <div className="absolute left-10 right-10 bottom-10 text-[11px] text-gray-700 text-center">
                AME ONE — Logbook Module (Print edition)
              </div>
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
                    className="w-full h-6 border border-gray-300 bg-blue-100"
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
                    className="w-full h-6 border border-gray-300 bg-blue-100"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Instructions */}
        <div className="px-2 py-2 border-b border-black">
          <div className="font-semibold mb-1">Instructions</div>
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

        {/* Signatory table */}
        {signatoriesExpanded && (
        <table className="w-full border-b border-black border-collapse">
          <thead>
            <tr>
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
                      className="w-full h-6 border border-gray-300 bg-blue-100"
                    />

                    {/* UI-only: email + verify */}
                    <div className="screen-only mt-1 flex items-center gap-2">
                      <input
                        type="email"
                        value={s.email}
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

                    {/* Supporting docs upload */}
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
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="text"
                      value={s.licenceNumber}
                      onChange={(e) =>
                        updateSignatory(idx, { licenceNumber: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-blue-100"
                    />
                  </td>

                  <td className="border-t border-l border-black px-1 py-1">
                    <input
                      type="text"
                      value={s.initials}
                      onChange={(e) =>
                        updateSignatory(idx, { initials: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-blue-100"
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
                    <div className="w-full min-h-[24px] border border-gray-300 bg-blue-50 flex items-center">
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
                      onChange={(e) =>
                        updateSignatory(idx, { dateSigned: e.target.value })
                      }
                      onBlur={async () => {
                        try {
                          await saveSignatoryRow(idx);
                        } catch {}
                      }}
                      className="w-full h-6 border border-gray-300 bg-blue-100 text-[10px]"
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
        </div>

        {/* Maintenance Task Log */}
        <div className="px-2 pt-2">
          <div className="font-semibold mb-1">MAINTENANCE TASK LIST</div>
        </div>

        <table className="w-full border-t border-black border-collapse">
          <thead>
            <tr>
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
              <th className="border-b border-l border-black px-2 py-1 w-[16%]">
                Initials of AME or equivalent person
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
                        colSpan={6}
                        className="border-t border-black bg-gray-100 px-2 py-1 font-semibold"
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
                  </tr>

                  {isExpanded &&
                    group.tasks.map((task, index) => {
                      const rowIndex = start + index;
                      const status = taskStatus[rowIndex];
                      const locked = isRowLocked(status);

                      const signActive = status === 'signed';
                      const naActive = status === 'na';

                      const signedIdx = signedBySignatoryIndex[rowIndex];
                      const signedSigSvg =
                        signedIdx >= 0
                          ? signatories[signedIdx]?.signatureSvg ?? ''
                          : '';

                      return (
                        <tr key={task.id}>
                          <td className="border-t border-black px-2 py-1" />

                          <td className="border-t border-l border-black px-2 py-1">
                            <div className="flex items-start justify-between gap-2">
                              <span>• {task.text}</span>
                              <span className="screen-only text-[10px] text-gray-500">
                                {getStatusLabel(status)}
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
                                'w-full h-6 border border-gray-300 bg-blue-100 text-[10px]',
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
                                'w-full h-6 border border-gray-300 bg-blue-100',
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
                                'w-full h-6 border border-gray-300 bg-blue-100',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />
                          </td>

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
                                'w-full h-6 border border-gray-300 bg-blue-100',
                                locked && 'bg-gray-200 text-gray-700',
                              )}
                            />

                            {signActive && signedSigSvg && (
                              <div
                                className="mt-1 border border-gray-300 bg-white overflow-hidden"
                                style={{ padding: '2px' }}
                              >
                                {/* CRIT-4 containment (Block 0): stored
                                    signatory SVG as <img> data URI, never
                                    dangerouslySetInnerHTML (see the
                                    signatory table above). CRIT-3
                                    containment: every 'signed' row here is
                                    a LOCAL mark with no AuditEvent behind
                                    it, so the signature image is
                                    screen-only — the row must not PRINT
                                    as signed; in print only the
                                    "not verified" seal below appears. */}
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

                                {/* CRIT-3 containment (Block 0, 4 Dec
                                    2026): this button used to set the row
                                    status to 'signed' purely in local
                                    state — no network call, no AuditEvent
                                    — bypassing the audited remote signing
                                    flow. That effect is REMOVED. The
                                    button stays visible but disabled so
                                    the layout does not shift; signing a
                                    task will happen only through the
                                    signatory's verified signature flow
                                    (wiring = Block 3, "Pedir
                                    assinatura"). The explanatory note
                                    under the buttons says the same in
                                    words, since disabled buttons do not
                                    reliably show their title tooltip. */}
                                <button
                                  type="button"
                                  disabled
                                  title="Signing from this screen is disabled: a task counts as signed only when the signatory signs through the verified signature flow."
                                  className={cx(
                                    btnBase,
                                    signActive ? btnActive : btnInactive,
                                    btnDisabled,
                                  )}
                                  aria-pressed={signActive}
                                >
                                  Sign
                                </button>

                                <button
                                  type="button"
                                  disabled={locked && !naActive}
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
                                    locked && !naActive && btnDisabled,
                                  )}
                                  aria-pressed={naActive}
                                >
                                  Mark N/A
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setSignedBySignatoryIndex((prev) => {
                                      const next = [...prev];
                                      next[rowIndex] = -1;
                                      return next;
                                    });
                                    setRowStatus(rowIndex, 'pending');
                                  }}
                                  className={cx(btnBase, btnInactive)}
                                >
                                  Undo
                                </button>
                              </div>

                              <div className="text-[10px] text-gray-500">
                                Signing from this screen is disabled: a task
                                counts as signed only when the signatory
                                signs through the verified signature flow.
                              </div>

                              <div className="text-[10px] text-gray-500">
                                Status: {getStatusLabel(status)}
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

        {/* BACK COVER (PRINT ONLY) — no Applicant/File */}
        <div className="print-only">
          <div className="border border-black min-h-[1050px] p-10 relative flex flex-col">
            <div className="flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_SRC} alt="" className="w-80 opacity-90" />
            </div>

            <div className="text-center text-[11px] text-gray-600 mt-6">
              AME ONE — Aircraft Maintenance Engineer Platform
              <br />
              Logbook module · Generated on {generatedDate}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
