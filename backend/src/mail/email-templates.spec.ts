import { describe, expect, it } from 'vitest';
import { escapeHtml, renderEmail, TemplateError } from './email-templates.js';

const ctx = { brand: 'Skilconomy' };

describe('renderEmail', () => {
  it('escapes HTML in every variable', () => {
    const mail = renderEmail('APPLICATION_RECEIVED', { firstName: '<script>alert(1)</script>', reference: 'APP-1', programme: 'A & B', cohort: 'Jan' }, ctx);
    expect(mail.html).not.toContain('<script>');
    expect(mail.html).toContain('&lt;script&gt;');
    expect(mail.html).toContain('A &amp; B');
  });

  it('escapeHtml handles quotes', () => {
    expect(escapeHtml(`"'<>&`)).toBe('&quot;&#39;&lt;&gt;&amp;');
  });

  const admit = {
    decision: 'ADMIT', firstName: 'Ada', programme: 'Backend', cohort: 'January 2027', startDate: '2027-01-11',
    orderReference: 'ORD-123', amount: '150,000.00', currency: 'NGN', dueAt: '2026-12-12T10:00:00.000Z',
    transferNarration: 'ORD-123', bankDetails: { bankName: 'Test Bank', accountName: 'Skilconomy Ltd', accountNumber: '0123456789', sortCode: null },
    accountLink: 'https://training.example.com/set-password?token=abc', needsPassword: true, invitationExpiresInHours: 72,
  };

  it('ADMIT mail has bank details, reference, deadline and set-password link', () => {
    const mail = renderEmail('ADMISSION_DECISION', admit, ctx);
    for (const part of ['ORD-123', 'Test Bank', '0123456789', '150,000.00', 'token=abc', '72 hours', 'Set your password']) {
      expect(mail.text).toContain(part);
    }
    expect(mail.html).toContain('href="https://training.example.com/set-password?token=abc"');
  });

  it('ADMIT mail without bank details still renders', () => {
    const mail = renderEmail('ADMISSION_DECISION', { ...admit, bankDetails: null }, ctx);
    expect(mail.text).toContain('bank details separately');
  });

  it('REJECT mail never contains an internal reason', () => {
    const mail = renderEmail('ADMISSION_DECISION', { decision: 'REJECT', firstName: 'Ada', programme: 'Backend', cohort: 'Jan', reference: 'APP-9', reason: 'SECRET-INTERNAL-REASON' }, ctx);
    expect(mail.text).not.toContain('SECRET-INTERNAL-REASON');
    expect(mail.html).not.toContain('SECRET-INTERNAL-REASON');
  });

  it('WAITLIST mail mentions the waitlist', () => {
    expect(renderEmail('ADMISSION_DECISION', { decision: 'WAITLIST', programme: 'Backend', cohort: 'Jan', reference: 'APP-9' }, ctx).subject).toContain('waitlist');
  });

  it('PAYMENT_REJECTED shows the reason and attempts left', () => {
    const mail = renderEmail('PAYMENT_REJECTED', { firstName: 'Ada', orderReference: 'ORD-1', reason: 'Amount does not match', attemptsRemaining: 2, dueAt: '2026-12-12T10:00:00.000Z' }, ctx);
    expect(mail.text).toContain('Amount does not match');
    expect(mail.text).toContain('2 attempts remaining');
  });

  it('formats dates in Lagos time', () => {
    const mail = renderEmail('PAYMENT_REJECTED', { orderReference: 'O', reason: 'x', attemptsRemaining: 1, dueAt: '2026-12-12T23:30:00.000Z' }, ctx);
    expect(mail.text).toContain('13 December 2026'); // 00:30 in Lagos
  });

  it('rejects unusable links and unknown types with TemplateError', () => {
    expect(() => renderEmail('INVITATION', { link: 'javascript:alert(1)' }, ctx)).toThrow(TemplateError);
    expect(() => renderEmail('PASSWORD_RESET', {}, ctx)).toThrow(TemplateError);
    expect(() => renderEmail('NOPE', {}, ctx)).toThrow(TemplateError);
  });

  it('has no template for the retired PAYMENT_VERIFIED type (enrolment sends ENROLLMENT_CONFIRMED instead)', () => {
    expect(() => renderEmail('PAYMENT_VERIFIED', { orderReference: 'O' }, ctx)).toThrow(TemplateError);
  });

  it('LEAD_RECEIVED confirms a service request or a consultation, with escaped values', () => {
    const svc = renderEmail('LEAD_RECEIVED', { name: 'Ada <b>', source: 'SERVICE_ENQUIRY', serviceName: 'Web App', topic: null }, ctx);
    expect(svc.subject).toBe('We received your request');
    expect(svc.text).toContain('Web App');
    expect(svc.html).not.toContain('<b>');
    const con = renderEmail('LEAD_RECEIVED', { name: 'Ada', source: 'CONSULTATION_REQUEST', serviceName: null, topic: 'Branding' }, ctx);
    expect(con.subject).toContain('consultation');
    expect(con.text).toContain('Branding');
  });

  it('ORDER_EXTENDED shows the new deadline and the account link', () => {
    const mail = renderEmail('ORDER_EXTENDED', {
      firstName: 'Ada', orderReference: 'ORD-9', dueAt: '2026-12-20T10:00:00.000Z', programme: 'Backend', cohort: 'Jan 2027',
      accountLink: 'https://training.example.com/set-password?token=t', needsPassword: true,
    }, ctx);
    expect(mail.text).toContain('ORD-9');
    expect(mail.text).toContain('20 December 2026');
    expect(mail.text).toContain('token=t');
    expect(() => renderEmail('ORDER_EXTENDED', { programme: 'P' }, ctx)).toThrow(TemplateError);
  });

  it('renders every other type', () => {
    expect(renderEmail('ENROLLMENT_CONFIRMED', { programme: 'P', cohort: 'C', startDate: '2027-01-11', orderReference: 'O', accountLink: 'https://x.test/a', needsPassword: false }, ctx).text).toContain('dashboard');
    expect(renderEmail('PAYMENT_PROOF_RECEIVED', { orderReference: 'O', studentName: 'Ada' }, ctx).text).toContain('Ada');
    expect(renderEmail('ADMIN_ALERT', { kind: 'lead.created', leadId: 'L1', name: 'Bob' }, ctx).text).toContain('Bob');
    expect(renderEmail('ADMIN_ALERT', { kind: 'application.submitted', reference: 'APP-1', programme: 'P', cohort: 'C' }, ctx).subject).toContain('APP-1');
    expect(renderEmail('ADMIN_ALERT', { kind: 'other' }, ctx).subject).toBe('Notification');
  });
});
