// Canonical server-side reconstruction of signature SVGs (CRIT-4
// full fix, P0 Block 2, owner-approved 4 Dec 2026).
//
// The defect this closes: both signature-acceptance routes stored the
// client-supplied SVG verbatim in Signatory.signatureSvg. That string
// is attacker-controlled (anyone holding a verification token — or
// abusing the endpoint — could submit arbitrary markup), so a stored
// payload could carry <script>, event handlers, <foreignObject>, etc.
// Block 0 contained the render sites (stored SVGs are only ever
// rendered as <img> data URIs, never innerHTML); this module closes
// the STORAGE side: nothing reaches the database unless it can be
// rebuilt, token by token, from the tiny grammar the two legitimate
// signature pads actually produce.
//
// The ONLY legitimate producers (verified in code, 4 Dec 2026):
//   1. src/components/SignaturePad.tsx — optional XML prolog, one
//      <svg>, ONE <path> whose d uses only M/L commands (numbers with
//      up to 2 decimals), stroke-width 2.2.
//   2. The pad in src/app/api/signatories/verify/[token]/page.tsx —
//      one <svg> (520x180), ONE <path> PER STROKE whose d uses M/Q/L
//      (numbers with 1 decimal), stroke-width 2.6.
// Both use fill="none", stroke="#111827", stroke-linecap="round",
// stroke-linejoin="round".
//
// Design: FAIL-CLOSED canonical RECONSTRUCTION. The input is parsed
// with a strict hand-rolled scanner (no DOM, no regex-over-XML); any
// deviation from the producers' grammar returns null. On success the
// output is REBUILT from the validated pieces only — fixed element
// and attribute sets, fixed stroke colour, numbers re-joined from
// their original validated token strings — so the stored string is
// canonical by construction and the function is idempotent:
// canonicalize(canonicalize(x)) === canonicalize(x).
//
// This file has NO imports, so the house tests can transpile it
// standalone (scripts/test-signature-svg.mjs), like
// lib/purchaseRules.ts and lib/webhookEventClaim.ts.

const SVG_XMLNS = 'http://www.w3.org/2000/svg';
const MAX_INPUT_CHARS = 100000;
const MAX_PATHS = 512;
const MAX_TOKENS_PER_PATH = 20000;
const MAX_DIMENSION = 4096;
const MAX_COORDINATE = 100000;
const DEFAULT_STROKE_WIDTH = '2.2';

const NUMBER_RE = /^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const NUMBER_AT_RE = /^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
const STROKE_COLOUR_RE = /^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/;
const ATTR_NAME_RE = /^[A-Za-z_][A-Za-z0-9_.:-]*/;

const SVG_ATTRS = new Set(['xmlns', 'width', 'height', 'viewBox']);
const PATH_ATTRS = new Set([
  'd',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
]);

type Attrs = Map<string, string>;

type ParsedTag = {
  attrs: Attrs;
  selfClosing: boolean;
  end: number; // index just past the closing '>'
};

/** Parse the attribute list + tag ending starting at `pos` (just past
 *  the tag name). Strict: name="value" or name='value' pairs only,
 *  whitespace-separated, no duplicates, no unquoted values, values
 *  may not contain '<' or '>'. Returns null on any junk. */
function parseTagTail(s: string, pos: number): ParsedTag | null {
  const attrs: Attrs = new Map();
  let i = pos;
  for (;;) {
    let sawWs = false;
    while (i < s.length && /\s/.test(s[i])) {
      i += 1;
      sawWs = true;
    }
    if (i >= s.length) return null;
    if (s[i] === '>') return { attrs, selfClosing: false, end: i + 1 };
    if (s[i] === '/' && s[i + 1] === '>') return { attrs, selfClosing: true, end: i + 2 };
    // An attribute must be preceded by whitespace (the first one is
    // preceded by the whitespace after the tag name, enforced by the
    // caller checking the char right after the name).
    if (!sawWs) return null;
    const nameMatch = ATTR_NAME_RE.exec(s.slice(i));
    if (!nameMatch) return null;
    const name = nameMatch[0];
    i += name.length;
    if (attrs.has(name)) return null; // duplicate attribute
    if (s[i] !== '=') return null;
    i += 1;
    const quote = s[i];
    if (quote !== '"' && quote !== "'") return null; // unquoted value
    i += 1;
    const valueStart = i;
    while (i < s.length && s[i] !== quote) {
      if (s[i] === '<' || s[i] === '>') return null;
      i += 1;
    }
    if (i >= s.length) return null; // unterminated value
    attrs.set(name, s.slice(valueStart, i));
    i += 1; // past the closing quote
  }
}

/** If a tag opening `<name` (followed by whitespace, '/' or '>') sits
 *  at `pos`, return the index just past the name; else null. */
function tagNameAt(s: string, pos: number, name: string): number | null {
  if (!s.startsWith(`<${name}`, pos)) return null;
  const next = s[pos + 1 + name.length];
  if (next === undefined || !/[\s/>]/.test(next)) return null;
  return pos + 1 + name.length;
}

function skipWs(s: string, pos: number): number {
  let i = pos;
  while (i < s.length && /\s/.test(s[i])) i += 1;
  return i;
}

/** A standalone numeric attribute value: the whole string must be one
 *  number token. Returns the Number, or null. */
function numericValue(raw: string): number | null {
  const t = raw.trim();
  if (!NUMBER_RE.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function normalizeNumber(raw: string): string {
  return String(Number(raw));
}

type DToken = { kind: 'cmd' | 'num'; raw: string };

/** Tokenize + validate a path `d`. Tokens are the command letters
 *  M/L/Q (uppercase only) and numbers; separators are whitespace and
 *  commas. The ENTIRE string must be consumed. Arity per command
 *  group: the stream starts with M; M/L take an even count >= 2 of
 *  numbers; Q takes a multiple of 4, >= 4. Returns the rebuilt d
 *  (original token strings joined with single spaces) or null. */
function canonicalizePathData(d: string): string | null {
  const tokens: DToken[] = [];
  let i = 0;
  while (i < d.length) {
    const ch = d[i];
    if (/\s/.test(ch) || ch === ',') {
      i += 1;
      continue;
    }
    if (ch === 'M' || ch === 'L' || ch === 'Q') {
      tokens.push({ kind: 'cmd', raw: ch });
      i += 1;
      continue;
    }
    const m = NUMBER_AT_RE.exec(d.slice(i));
    if (!m) return null;
    const n = Number(m[0]);
    if (!Number.isFinite(n) || Math.abs(n) > MAX_COORDINATE) return null;
    tokens.push({ kind: 'num', raw: m[0] });
    i += m[0].length;
  }
  if (tokens.length === 0 || tokens.length > MAX_TOKENS_PER_PATH) return null;
  if (tokens[0].kind !== 'cmd' || tokens[0].raw !== 'M') return null;

  // Arity walk over command groups.
  let idx = 0;
  while (idx < tokens.length) {
    const cmd = tokens[idx];
    if (cmd.kind !== 'cmd') return null;
    idx += 1;
    let count = 0;
    while (idx < tokens.length && tokens[idx].kind === 'num') {
      count += 1;
      idx += 1;
    }
    if (cmd.raw === 'M' || cmd.raw === 'L') {
      if (count < 2 || count % 2 !== 0) return null;
    } else {
      // Q
      if (count < 4 || count % 4 !== 0) return null;
    }
  }

  return tokens.map((t) => t.raw).join(' ');
}

type CanonicalPath = { d: string; strokeWidth: string };

function canonicalizePathAttrs(attrs: Attrs): CanonicalPath | null {
  for (const name of attrs.keys()) {
    if (!PATH_ATTRS.has(name)) return null;
  }
  const dRaw = attrs.get('d');
  if (dRaw === undefined) return null;
  const fill = attrs.get('fill');
  if (fill !== undefined && fill !== 'none') return null;
  const stroke = attrs.get('stroke');
  if (stroke !== undefined && !STROKE_COLOUR_RE.test(stroke)) return null;
  const linecap = attrs.get('stroke-linecap');
  if (linecap !== undefined && linecap !== 'round') return null;
  const linejoin = attrs.get('stroke-linejoin');
  if (linejoin !== undefined && linejoin !== 'round') return null;

  let strokeWidth = DEFAULT_STROKE_WIDTH;
  const swRaw = attrs.get('stroke-width');
  if (swRaw !== undefined) {
    const sw = numericValue(swRaw);
    if (sw === null || sw < 0.1 || sw > 20) return null;
    strokeWidth = normalizeNumber(swRaw.trim());
  }

  const d = canonicalizePathData(dRaw);
  if (d === null) return null;
  return { d, strokeWidth };
}

/**
 * Validate `input` as a signature SVG from one of the two legitimate
 * pads and return its canonical reconstruction, or null for ANY
 * deviation (fail-closed). See the file header for the grammar.
 */
export function canonicalizeSignatureSvg(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  let s = input.trim();
  if (s.length < 1 || s.length > MAX_INPUT_CHARS) return null;

  // No entities exist in legitimate output — any '&' (named, numeric
  // or a bare ampersand) is a deviation.
  if (s.includes('&')) return null;
  // No comments, DOCTYPE or CDATA anywhere.
  if (s.includes('<!')) return null;

  // Strip ONE optional leading XML prolog; '<?' anywhere else fails.
  if (s.startsWith('<?')) {
    if (!s.startsWith('<?xml')) return null;
    const prologEnd = s.indexOf('?>');
    if (prologEnd < 0) return null;
    s = s.slice(prologEnd + 2);
  }
  if (s.includes('<?')) return null;

  // ---- strict tag walk: <svg> ( <path/> | <path></path> )* </svg> ----
  let pos = skipWs(s, 0);
  const svgNameEnd = tagNameAt(s, pos, 'svg');
  if (svgNameEnd === null) return null;
  const svgTag = parseTagTail(s, svgNameEnd);
  if (!svgTag || svgTag.selfClosing) return null;
  pos = svgTag.end;

  const paths: CanonicalPath[] = [];
  for (;;) {
    pos = skipWs(s, pos);
    if (s.startsWith('</svg>', pos)) {
      pos += '</svg>'.length;
      break;
    }
    const pathNameEnd = tagNameAt(s, pos, 'path');
    if (pathNameEnd === null) return null;
    const pathTag = parseTagTail(s, pathNameEnd);
    if (!pathTag) return null;
    pos = pathTag.end;
    if (!pathTag.selfClosing) {
      pos = skipWs(s, pos);
      if (!s.startsWith('</path>', pos)) return null;
      pos += '</path>'.length;
    }
    const canonicalPath = canonicalizePathAttrs(pathTag.attrs);
    if (canonicalPath === null) return null;
    paths.push(canonicalPath);
    if (paths.length > MAX_PATHS) return null;
  }
  pos = skipWs(s, pos);
  if (pos !== s.length) return null; // trailing junk / text
  if (paths.length < 1) return null;

  // ---- svg attributes ----
  const svgAttrs = svgTag.attrs;
  for (const name of svgAttrs.keys()) {
    if (!SVG_ATTRS.has(name)) return null;
  }
  const xmlns = svgAttrs.get('xmlns');
  if (xmlns !== undefined && xmlns !== SVG_XMLNS) return null;

  let widthNum: number | null = null;
  let heightNum: number | null = null;
  const widthRaw = svgAttrs.get('width');
  const heightRaw = svgAttrs.get('height');
  if (widthRaw !== undefined) {
    widthNum = numericValue(widthRaw);
    if (widthNum === null || widthNum <= 0 || widthNum > MAX_DIMENSION) return null;
  }
  if (heightRaw !== undefined) {
    heightNum = numericValue(heightRaw);
    if (heightNum === null || heightNum <= 0 || heightNum > MAX_DIMENSION) return null;
  }

  let viewW: number | null = null;
  let viewH: number | null = null;
  const viewBoxRaw = svgAttrs.get('viewBox');
  if (viewBoxRaw !== undefined) {
    const parts = viewBoxRaw.trim().split(/[\s,]+/).filter((p) => p.length > 0);
    if (parts.length !== 4) return null;
    const nums: number[] = [];
    for (const p of parts) {
      if (!NUMBER_RE.test(p)) return null;
      const n = Number(p);
      if (!Number.isFinite(n)) return null;
      nums.push(n);
    }
    if (nums[0] !== 0 || nums[1] !== 0) return null;
    if (nums[2] <= 0 || nums[2] > MAX_DIMENSION) return null;
    if (nums[3] <= 0 || nums[3] > MAX_DIMENSION) return null;
    viewW = nums[2];
    viewH = nums[3];
  }

  // W/H: from viewBox preferably, else width/height; both present
  // must agree; neither present fails.
  let W: string;
  let H: string;
  if (viewW !== null && viewH !== null) {
    if (widthNum !== null && Math.abs(widthNum - viewW) > 0.01) return null;
    if (heightNum !== null && Math.abs(heightNum - viewH) > 0.01) return null;
    W = String(viewW);
    H = String(viewH);
  } else if (widthNum !== null && heightNum !== null) {
    W = String(widthNum);
    H = String(heightNum);
  } else {
    return null;
  }

  // ---- canonical reconstruction (fixed shape, validated pieces) ----
  let out = `<svg xmlns="${SVG_XMLNS}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  for (const p of paths) {
    out += `<path d="${p.d}" fill="none" stroke="#111827" stroke-width="${p.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  out += '</svg>';
  return out;
}
