/**
 * Pure e-mail rendering: payload in, { subject, html, text } out. No I/O, so it is fully unit-testable.
 * Every variable is HTML-escaped, links must be http(s), and dates are shown in Lagos time.
 */
export interface RenderedEmail { subject: string; html: string; text: string }
export interface RenderContext { brand: string }

/** The payload is unusable (e.g. a required link is missing). Retrying cannot help, so the worker marks it DEAD. */
export class TemplateError extends Error {
  constructor(message: string) { super(message); this.name = 'TemplateError'; }
}

type Payload = Record<string, unknown>;

export const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');

const link = (v: unknown, what: string): string => {
  const raw = str(v);
  let url: URL;
  try { url = new URL(raw); } catch { throw new TemplateError(`${what} link is missing or invalid`); }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new TemplateError(`${what} link must be http(s)`);
  return url.toString();
};

export function formatDate(value: unknown, withTime = false): string {
  const raw = str(value);
  if (!raw) return '';
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos', day: 'numeric', month: 'long', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date);
}

interface Block { p?: string; button?: { label: string; url: string }; rows?: Array<[string, string]>; note?: string }

function layout(ctx: RenderContext, subject: string, greeting: string, blocks: Block[]): RenderedEmail {
  const b = escapeHtml(ctx.brand);
  const html: string[] = [];
  const text: string[] = [greeting, ''];
  for (const block of blocks) {
    if (block.p) { html.push(`<p style="margin:0 0 16px">${escapeHtml(block.p)}</p>`); text.push(block.p, ''); }
    if (block.rows) {
      html.push('<table role="presentation" style="border-collapse:collapse;margin:0 0 16px;width:100%">' + block.rows.map(([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#555;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;font-weight:600">${escapeHtml(v)}</td></tr>`).join('') + '</table>');
      text.push(...block.rows.map(([k, v]) => `${k}: ${v}`), '');
    }
    if (block.button) {
      html.push(`<p style="margin:0 0 16px"><a href="${escapeHtml(block.button.url)}" style="background:#111;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none;display:inline-block">${escapeHtml(block.button.label)}</a></p>`
        + `<p style="margin:0 0 16px;font-size:12px;color:#777">If the button does not work, copy this link into your browser:<br>${escapeHtml(block.button.url)}</p>`);
      text.push(`${block.button.label}: ${block.button.url}`, '');
    }
    if (block.note) { html.push(`<p style="margin:0 0 16px;font-size:13px;color:#555">${escapeHtml(block.note)}</p>`); text.push(block.note, ''); }
  }
  text.push(`— ${ctx.brand}`);
  return {
    subject,
    text: text.join('\n'),
    html: `<!doctype html><html><body style="margin:0;background:#f5f5f5"><div style="max-width:560px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#111;background:#fff">`
      + `<p style="margin:0 0 16px">${escapeHtml(greeting)}</p>${html.join('')}<p style="margin:24px 0 0;color:#777">— ${b}</p></div></body></html>`,
  };
}

/** "10 minutes", "1 hour", "72 hours": minutes win; the older hours field is still understood. */
export function lifetime(minutes: unknown, legacyHours?: unknown, fallbackHours = 72): string {
  let m = Number(minutes);
  if (!Number.isFinite(m) || m <= 0) m = (Number(legacyHours) > 0 ? Number(legacyHours) : fallbackHours) * 60;
  if (m % 60 === 0) {
    const h = m / 60;
    return `${h} hour${h === 1 ? '' : 's'}`;
  }
  return `${m} minute${m === 1 ? '' : 's'}`;
}
const hello = (p: Payload): string => (str(p.firstName) ? `Hello ${str(p.firstName)},` : 'Hello,');

function renderAdmission(p: Payload, ctx: RenderContext): RenderedEmail {
  const decision = str(p.decision);
  const programme = str(p.programme), cohort = str(p.cohort);
  if (decision === 'ADMIT') {
    const bank = (p.bankDetails ?? null) as Record<string, unknown> | null;
    const rows: Array<[string, string]> = [['Order reference', str(p.orderReference)], ['Amount', `${str(p.currency)} ${str(p.amount)}`.trim()], ['Pay by', formatDate(p.dueAt, true)]];
    const bankRows: Array<[string, string]> = bank
      ? [['Bank', str(bank.bankName)], ['Account name', str(bank.accountName)], ['Account number', str(bank.accountNumber)], ...(str(bank.sortCode) ? [['Sort code', str(bank.sortCode)] as [string, string]] : []), ['Transfer narration', str(p.transferNarration || p.orderReference)]]
      : [];
    return layout(ctx, `You have been admitted to ${programme}`, hello(p), [
      { p: `Congratulations! You have been admitted to ${programme} (${cohort}), starting ${formatDate(p.startDate)}.` },
      { p: 'To secure your place, pay by bank transfer and upload your proof of payment from your account.' },
      { rows },
      bankRows.length ? { p: 'Transfer to:', rows: bankRows } : { p: 'Our team will send you the bank details separately.' },
      { p: 'Please use the transfer narration exactly as shown so we can match your payment. Seats are confirmed when your payment is verified.' },
      { button: { label: p.needsPassword ? 'Set your password' : 'Open your account', url: link(p.accountLink, 'Account') } },
      ...(p.needsPassword ? [{ note: `This set-password link expires in ${lifetime(p.invitationExpiresInMinutes, p.invitationExpiresInHours)}.` }] : []),
    ]);
  }
  if (decision === 'WAITLIST') {
    return layout(ctx, `You are on the waitlist for ${programme}`, hello(p), [
      { p: `Thank you for applying to ${programme} (${cohort}). The cohort is currently full, so we have placed you on the waitlist.` },
      { p: 'If a seat opens up we will contact you by e-mail. You do not need to do anything now.' },
      { rows: [['Application reference', str(p.reference)]] },
    ]);
  }
  // REJECT: deliberately generic. The internal reason is never e-mailed.
  return layout(ctx, `Your application to ${programme}`, hello(p), [
    { p: `Thank you for your interest in ${programme} (${cohort}). After careful review we are unable to offer you a place in this cohort.` },
    { p: 'We appreciate the time you took to apply and encourage you to apply again for a future cohort.' },
    { rows: [['Application reference', str(p.reference)]] },
  ]);
}

function renderAlert(p: Payload, ctx: RenderContext): RenderedEmail {
  const kind = str(p.kind);
  if (kind === 'lead.created') {
    const rows = Object.entries(p).filter(([k, v]) => k !== 'kind' && k !== 'leadId' && (typeof v === 'string' || typeof v === 'number') && str(v)).map(([k, v]) => [k, str(v)] as [string, string]);
    return layout(ctx, 'New lead received', 'Hello,', [{ p: 'A new lead was submitted on the website.' }, { rows: [['Lead ID', str(p.leadId)], ...rows] }, { note: 'Open the admin panel to assign and follow up.' }]);
  }
  if (kind === 'application.submitted') {
    return layout(ctx, `New application ${str(p.reference)}`, 'Hello,', [
      { p: 'A new training application was submitted.' },
      { rows: [['Reference', str(p.reference)], ['Programme', str(p.programme)], ['Cohort', str(p.cohort)]] },
      { note: 'Open the admin panel to review it.' },
    ]);
  }
  return layout(ctx, 'Notification', 'Hello,', [{ p: str(p.message) || 'There is a new item that needs your attention.' }]);
}

export function renderEmail(type: string, payload: unknown, ctx: RenderContext): RenderedEmail {
  const p = (typeof payload === 'object' && payload !== null ? payload : {}) as Payload;
  switch (type) {
    case 'INVITATION':
      return layout(ctx, `You have been invited to ${ctx.brand}`, hello(p), [
        { p: `An account has been created for you on ${ctx.brand}. Set your password to get started.` },
        { button: { label: 'Set your password', url: link(p.link, 'Invitation') } },
        { note: `This link expires in ${lifetime(p.expiresInMinutes, p.expiresInHours)}.` },
      ]);
    case 'PASSWORD_RESET':
      return layout(ctx, 'Reset your password', hello(p), [
        { p: 'We received a request to reset your password.' },
        { button: { label: 'Choose a new password', url: link(p.link, 'Password reset') } },
        { note: `This link expires in ${lifetime(p.expiresInMinutes, undefined, 60)}. If you did not ask for this, you can ignore this e-mail; your password will not change.` },
      ]);
    case 'APPLICATION_RECEIVED': {
      const wait = p.waitlisted === true;
      return layout(ctx, `We received your application (${str(p.reference)})`, hello(p), [
        { p: `Thank you for applying to ${str(p.programme)} (${str(p.cohort)}).` },
        { p: wait ? 'The cohort is currently full, so your application has been added to the waitlist. We will contact you if a seat opens up.' : 'Our admissions team will review it and get back to you by e-mail.' },
        { rows: [['Application reference', str(p.reference)]] },
      ]);
    }
    case 'ADMISSION_DECISION': return renderAdmission(p, ctx);
    case 'PAYMENT_PROOF_RECEIVED':
      return layout(ctx, `Payment proof received: ${str(p.orderReference)}`, 'Hello,', [
        { p: 'A student uploaded proof of payment that needs verification.' },
        { rows: [['Order', str(p.orderReference)], ['Student', str(p.studentName)]] },
        { note: 'Open the admin panel to verify or reject it.' },
      ]);
    case 'PAYMENT_REJECTED': {
      const left = Number(p.attemptsRemaining);
      return layout(ctx, `Action needed: payment proof for ${str(p.orderReference)}`, hello(p), [
        { p: 'We could not verify the proof of payment you uploaded.' },
        { rows: [['Order', str(p.orderReference)], ['Reason', str(p.reason) || 'Not specified'], ...(str(p.dueAt) ? [['Pay by', formatDate(p.dueAt, true)] as [string, string]] : [])] },
        { p: Number.isFinite(left) && left > 0 ? `You can upload a corrected proof (${left} attempt${left === 1 ? '' : 's'} remaining).` : 'Please contact our team for help.' },
      ]);
    }
    case 'ENROLLMENT_CONFIRMED':
      return layout(ctx, `You are enrolled in ${str(p.programme)}`, hello(p), [
        { p: `Your payment has been verified and your place in ${str(p.programme)} (${str(p.cohort)}) is confirmed. Classes start on ${formatDate(p.startDate)}.` },
        { rows: [['Order', str(p.orderReference)], ['Amount paid', `${str(p.currency)} ${str(p.amount)}`.trim()]] },
        { button: { label: p.needsPassword ? 'Set your password' : 'Go to your dashboard', url: link(p.accountLink, 'Account') } },
      ]);
    case 'LEAD_RECEIVED': {
      const consultation = str(p.source) === 'CONSULTATION_REQUEST';
      const rows: Array<[string, string]> = [
        ...(str(p.serviceName) ? [['Service', str(p.serviceName)] as [string, string]] : []),
        ...(str(p.topic) ? [['Topic', str(p.topic)] as [string, string]] : []),
      ];
      return layout(ctx, consultation ? 'We received your consultation request' : 'We received your request', str(p.name) ? `Hello ${str(p.name)},` : 'Hello,', [
        { p: consultation ? 'Thank you for requesting a consultation. Our team will get back to you to confirm a time.' : 'Thank you for contacting us. Our team will review your request and get back to you.' },
        ...(rows.length ? [{ rows }] : []),
        { note: 'If you did not send this request, you can ignore this e-mail.' },
      ]);
    }
    case 'ORDER_EXTENDED':
      return layout(ctx, `More time to pay for ${str(p.programme)}`, hello(p), [
        { p: `We have given you more time to complete your payment for ${str(p.programme)} (${str(p.cohort)}).` },
        { rows: [['Order reference', str(p.orderReference)], ['New deadline', formatDate(p.dueAt, true)]] },
        { p: 'Sign in to your account to see the bank details and upload your proof of payment before the new deadline.' },
        { button: { label: p.needsPassword ? 'Set your password' : 'Open your account', url: link(p.accountLink, 'Account') } },
      ]);
    case 'ADMIN_ALERT': return renderAlert(p, ctx);
    default: throw new TemplateError(`No template for notification type ${type}`);
  }
}
