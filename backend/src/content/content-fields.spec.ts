import { describe, expect, it } from 'vitest';
import { normalizeFields, sanitizeBody } from './content-fields.js';

const msgs = (r: ReturnType<typeof normalizeFields>) => r.issues.flatMap((i) => i.messages).join(' | ');

describe('sanitizeBody', () => {
  it('removes HTML tags but keeps Markdown', () => {
    expect(sanitizeBody('# Title\n<script>alert(1)</script>Hello <b>world</b>\n> quote')).toBe('# Title\nalert(1)Hello world\n> quote');
    expect(sanitizeBody('<img src=x onerror=alert(1)>text')).toBe('text');
  });
  it('neutralises javascript: and data: links', () => {
    expect(sanitizeBody('[click](javascript:alert(1))')).toBe('[click](#)');
    expect(sanitizeBody('[x](  DATA:text/html;base64,AAA)')).toBe('[x](#)');
    expect(sanitizeBody('[ok](https://example.com)')).toBe('[ok](https://example.com)');
  });
  it('leaves no stray characters, whatever the parentheses inside the payload', () => {
    expect(sanitizeBody('a [x](javascript:alert(document.cookie)) b')).toBe('a [x](#) b');
    expect(sanitizeBody('[x](javascript:f(g(1))) tail')).toBe('[x](#) tail');
    expect(sanitizeBody('[x](javascript:a(b(c(d)))) [y](javascript:z()) end')).toBe('[x](#) [y](#) end');
    expect(sanitizeBody('[x](javascript:alert(1\nnext line')).toBe('[x](#)\nnext line');
    expect(sanitizeBody('[x](https://example.com/a_(b)) ok')).toBe('[x](https://example.com/a_(b)) ok');
  });
  it('catches schemes hidden by control characters and reference-style links', () => {
    expect(sanitizeBody('[x](java\tscript:alert(1))')).toBe('[x](#)');
    expect(sanitizeBody('[x][1]\n\n[1]: javascript:alert(1)')).toBe('[x][1]\n\n[1]: #');
  });
});

describe('normalizeFields', () => {
  it('accepts a project and normalises tags and links', () => {
    const r = normalizeFields('PROJECT', {
      stage: 'LIVE', tags: ['AI Tools', 'ai-tools', 'fintech'],
      links: [{ label: 'Demo', url: 'https://demo.example.com/x' }], highlights: ['Fast'], junk: 1,
    });
    expect(r.issues).toEqual([]);
    expect(r.value).toEqual({ stage: 'LIVE', tags: ['ai-tools', 'fintech'], links: [{ label: 'Demo', url: 'https://demo.example.com/x' }], highlights: ['Fast'] });
  });
  it('needs a valid stage and https links', () => {
    expect(msgs(normalizeFields('PROJECT', {}))).toMatch(/stage is required/);
    expect(msgs(normalizeFields('PROJECT', { stage: 'NOPE' }))).toMatch(/stage/);
    expect(msgs(normalizeFields('PROJECT', { stage: 'LIVE', links: [{ label: 'x', url: 'http://insecure.test' }] }))).toMatch(/https/);
    expect(msgs(normalizeFields('PROJECT', { stage: 'LIVE', links: [{ label: 'x', url: 'javascript:alert(1)' }] }))).toMatch(/https/);
    expect(msgs(normalizeFields('PROJECT', { stage: 'LIVE', tags: ['bad tag!'] }))).toMatch(/tag/);
    expect(msgs(normalizeFields('PROJECT', { stage: 'LIVE', tags: Array.from({ length: 11 }, (_, i) => `t${i}`) }))).toMatch(/at most 10/);
  });
  it('accepts an insight and requires a source for media coverage', () => {
    expect(normalizeFields('INSIGHT', { kind: 'ARTICLE', projectSlug: 'my-project', readingMinutes: 5 }).value).toEqual({ kind: 'ARTICLE', projectSlug: 'my-project', readingMinutes: 5 });
    expect(msgs(normalizeFields('INSIGHT', { kind: 'MEDIA_COVERAGE' }))).toMatch(/needs a source/);
    const ok = normalizeFields('INSIGHT', { kind: 'MEDIA_COVERAGE', source: { name: 'TechCabal', url: 'https://techcabal.com/a' } });
    expect(ok.issues).toEqual([]);
    expect(msgs(normalizeFields('INSIGHT', { kind: 'ARTICLE', readingMinutes: 0 }))).toMatch(/readingMinutes/);
    expect(msgs(normalizeFields('INSIGHT', { kind: 'ARTICLE', projectSlug: 'Bad Slug' }))).toMatch(/projectSlug/);
  });
  it('pages have no extra fields', () => {
    expect(normalizeFields('PAGE', { anything: 1 })).toEqual({ value: null, issues: [] });
    expect(normalizeFields('PAGE', 'x').issues).toHaveLength(1);
  });
});
