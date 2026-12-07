import type { ValidationIssue } from '../common/exceptions/app.exception.js';

export const PROJECT_STAGES = ['COMING_SOON', 'IN_RESEARCH', 'LIVE', 'COMPLETED'] as const;
export const INSIGHT_KINDS = ['ARTICLE', 'RESEARCH_NOTE', 'MEDIA_COVERAGE'] as const;
export type ContentKind = 'PROJECT' | 'INSIGHT' | 'PAGE';

/**
 * Bodies are Markdown. We remove every HTML tag and any javascript:/data: link target on save, so the
 * content editor can never be used to plant scripts. (The frontend must still render Markdown with raw HTML off.)
 */
// Browsers ignore tabs and line breaks inside a URL scheme, so "java<TAB>script:" must match too.
const spaced = (word: string) => word.split('').join('[\\t\\r\\n]*');
const BAD_SCHEME = `(?:${['javascript', 'data', 'vbscript'].map(spaced).join('|')})`;
const INLINE_START = new RegExp(`\\]\\(\\s*${BAD_SCHEME}:`, 'gi');

/** Replaces every "](javascript:...)" with "](#)", counting parentheses so any nesting depth is removed whole. */
function neutraliseInlineLinks(input: string): string {
  let out = '';
  let from = 0;
  INLINE_START.lastIndex = 0;
  for (let m = INLINE_START.exec(input); m; m = INLINE_START.exec(input)) {
    let depth = 1;
    let i = m.index + m[0].length;
    while (i < input.length && depth > 0) {
      if (input[i] === '(') depth++;
      else if (input[i] === ')') depth--;
      i++;
    }
    // Unbalanced: drop everything to the end of the line rather than leave part of the payload behind.
    if (depth > 0) i = input.indexOf('\n', m.index) === -1 ? input.length : input.indexOf('\n', m.index);
    out += input.slice(from, m.index) + '](#)';
    from = i;
    INLINE_START.lastIndex = i;
  }
  return out + input.slice(from);
}

export function sanitizeBody(input: string): string {
  return neutraliseInlineLinks(
    input
      // Other control characters can hide a scheme too, so remove them before looking for one.
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/<[^>]*>/g, ''),
  )
    // Reference-style definitions: [id]: javascript:...
    .replace(new RegExp(`^(\\s*\\[[^\\]]+\\]:)\\s*${BAD_SCHEME}:.*$`, 'gim'), '$1 #')
    .trim();
}

const TAG = /^[a-z0-9][a-z0-9-]{0,29}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const httpsUrl = (value: unknown): string | null => {
  if (typeof value !== 'string' || value.length > 500) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
};

const text = (value: unknown, max: number): string | null =>
  typeof value === 'string' && value.trim() && value.trim().length <= max ? value.replace(/[\u0000-\u001F\u007F]/g, '').trim() : null;

export interface NormalizedFields {
  value: Record<string, unknown> | null;
  issues: ValidationIssue[];
}

/** Checks the per-type `fields` and keeps only the fields we know. Unknown keys are dropped. */
export function normalizeFields(type: ContentKind, raw: unknown): NormalizedFields {
  const messages: string[] = [];
  const fail = (m: string) => { messages.push(m); };
  const input = (typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? raw : {}) as Record<string, unknown>;
  if (raw !== undefined && raw !== null && (typeof raw !== 'object' || Array.isArray(raw))) fail('must be an object');

  if (type === 'PAGE') {
    return { value: null, issues: messages.length ? [{ field: 'fields', messages }] : [] };
  }

  const out: Record<string, unknown> = {};

  if (type === 'PROJECT') {
    if (!PROJECT_STAGES.includes(input.stage as never)) fail(`stage is required and must be one of: ${PROJECT_STAGES.join(', ')}`);
    else out.stage = input.stage;
  } else {
    if (!INSIGHT_KINDS.includes(input.kind as never)) fail(`kind is required and must be one of: ${INSIGHT_KINDS.join(', ')}`);
    else out.kind = input.kind;
  }

  if (input.tags !== undefined) {
    if (!Array.isArray(input.tags) || input.tags.length > 10) fail('tags must be a list of at most 10 items');
    else {
      const tags = [...new Set(input.tags.map((t) => (typeof t === 'string' ? t.trim().toLowerCase().replace(/\s+/g, '-') : '')))];
      if (tags.some((t) => !TAG.test(t))) fail('each tag must be 1-30 characters: letters, digits and hyphens');
      else out.tags = tags;
    }
  }

  if (type === 'PROJECT') {
    if (input.links !== undefined) {
      if (!Array.isArray(input.links) || input.links.length > 10) fail('links must be a list of at most 10 items');
      else {
        const links = input.links.map((l) => {
          const o = (l ?? {}) as Record<string, unknown>;
          const label = text(o.label, 80);
          const url = httpsUrl(o.url);
          return label && url ? { label, url } : null;
        });
        if (links.some((l) => l === null)) fail('each link needs a label (max 80 characters) and an https url');
        else out.links = links;
      }
    }
    if (input.highlights !== undefined) {
      if (!Array.isArray(input.highlights) || input.highlights.length > 12) fail('highlights must be a list of at most 12 items');
      else {
        const highlights = input.highlights.map((h) => text(h, 160));
        if (highlights.some((h) => h === null)) fail('each highlight must be 1-160 characters');
        else out.highlights = highlights;
      }
    }
  } else {
    if (input.projectSlug !== undefined && input.projectSlug !== null) {
      if (typeof input.projectSlug !== 'string' || !SLUG.test(input.projectSlug)) fail('projectSlug must be a valid slug');
      else out.projectSlug = input.projectSlug;
    }
    if (input.readingMinutes !== undefined && input.readingMinutes !== null) {
      if (!Number.isInteger(input.readingMinutes) || (input.readingMinutes as number) < 1 || (input.readingMinutes as number) > 120) fail('readingMinutes must be a whole number from 1 to 120');
      else out.readingMinutes = input.readingMinutes;
    }
    const source = input.source as Record<string, unknown> | null | undefined;
    if (source !== undefined && source !== null) {
      const name = text(source.name, 120);
      const url = httpsUrl(source.url);
      if (!name || !url) fail('source needs a name (max 120 characters) and an https url');
      else out.source = { name, url };
    }
    if (out.kind === 'MEDIA_COVERAGE' && !out.source) fail('MEDIA_COVERAGE needs a source (the publication name and the https link)');
  }

  return { value: messages.length ? null : out, issues: messages.length ? [{ field: 'fields', messages }] : [] };
}
