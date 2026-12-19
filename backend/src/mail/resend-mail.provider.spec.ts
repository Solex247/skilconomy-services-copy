import { describe, expect, it, vi } from 'vitest';
import { MailSendError } from './mail.provider.js';
import { ResendMailProvider } from './resend-mail.provider.js';

const msg = { to: 'a@b.test', subject: 'S', html: '<p>h</p>', text: 'h' };
const make = (response: Response | Error) => {
  const fetchMock = vi.fn(async () => { if (response instanceof Error) throw response; return response; });
  return { fetchMock, provider: new ResendMailProvider('re_key', 'Skilconomy <no-reply@x.test>', fetchMock as unknown as typeof fetch) };
};
const failure = async (p: ResendMailProvider): Promise<MailSendError> => {
  try { await p.send(msg, 'id-1'); } catch (e) { return e as MailSendError; }
  throw new Error('expected failure');
};

describe('ResendMailProvider', () => {
  it('posts the message with auth and idempotency headers and returns the id', async () => {
    const { provider, fetchMock } = make(new Response(JSON.stringify({ id: 'rs_1' }), { status: 200 }));
    await expect(provider.send({ ...msg, replyTo: 'help@x.test' }, 'n-1')).resolves.toEqual({ id: 'rs_1' });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer re_key');
    expect(headers['Idempotency-Key']).toBe('n-1');
    const body = JSON.parse(init.body as string);
    expect(body).toMatchObject({ from: 'Skilconomy <no-reply@x.test>', to: ['a@b.test'], reply_to: 'help@x.test' });
  });

  it.each([[429], [500], [503], [401], [403]])('status %i is retryable', async (status) => {
    expect((await failure(make(new Response('err', { status })).provider)).retryable).toBe(true);
  });

  it.each([[400], [422]])('status %i is permanent', async (status) => {
    expect((await failure(make(new Response('bad', { status })).provider)).retryable).toBe(false);
  });

  it('network errors are retryable and Retry-After is honoured', async () => {
    expect((await failure(make(new Error('ECONNRESET')).provider)).retryable).toBe(true);
    const err = await failure(make(new Response('slow', { status: 429, headers: { 'retry-after': '90' } })).provider);
    expect(err.retryAfterSeconds).toBe(90);
  });
});
