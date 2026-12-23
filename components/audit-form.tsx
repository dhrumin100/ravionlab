'use client';

import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react';
import { site } from '@/lib/site';

/* Posts to Netlify Forms. The form is registered by public/__forms.html,
   so every field name here must also exist there. */
const ENDPOINT = '/__forms.html';
const TIMEOUT_MS = 15_000;

type Field = 'name' | 'email' | 'work';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const FIELDS: Field[] = ['name', 'email', 'work'];

const isField = (name: string): name is Field => (FIELDS as string[]).includes(name);

function check(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  if (field === 'name') return value ? undefined : 'Enter your name.';
  if (field === 'work') return value ? undefined : 'Tell us about the work. One line is enough.';
  if (!value) return 'Enter your work email.';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Enter an email like name@company.com.';
}

export default function AuditForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  // Without JavaScript the browser validates and posts the form itself.
  const [hydrated, setHydrated] = useState(false);
  const sending = useRef(false);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (status === 'sent') done.current?.focus();
  }, [status]);

  type Control = HTMLInputElement | HTMLTextAreaElement;

  function onBlur(e: FocusEvent<Control>) {
    const { name, value } = e.currentTarget;
    // Tabbing through an untouched field is not a mistake yet.
    if (!isField(name) || !value) return;
    setErrors((prev) => ({ ...prev, [name]: check(name, value) }));
  }

  function onInput(e: FormEvent<Control>) {
    const { name, value } = e.currentTarget;
    if (isField(name) && errors[name] && !check(name, value)) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;

    const form = e.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.set(key, String(value).trim()));

    const found: Errors = {};
    for (const f of FIELDS) found[f] = check(f, body.get(f) ?? '');
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    body.set('subject', `New audit request from ${body.get('name')}`);
    sending.current = true;
    setStatus('sending');
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: abort.signal,
      });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    } finally {
      window.clearTimeout(timer);
      sending.current = false;
    }
  }

  if (status === 'sent') {
    return (
      <div className="f-done" ref={done} tabIndex={-1} role="status">
        <h3>Thanks. We have your request.</h3>
        <p>We&apos;ll reply by email to set up your free session.</p>
      </div>
    );
  }

  const field = (name: Field) => ({
    id: `f-${name}`,
    name,
    required: true,
    onBlur,
    onInput,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
  });
  const error = (name: Field) =>
    errors[name] ? <p className="f-err" id={`e-${name}`}>{errors[name]}</p> : null;
  const busy = status === 'sending';

  return (
    <form
      className="form"
      name="audit"
      method="POST"
      action={ENDPOINT}
      aria-label="Book a free audit"
      noValidate={hydrated}
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="audit" />
      <input type="hidden" name="subject" value="New audit request" />
      <p className="f-trap" aria-hidden="true">
        <label>Leave this empty <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div className="f-field">
        <label htmlFor="f-name">Name</label>
        <input type="text" autoComplete="name" maxLength={100} {...field('name')} />
        {error('name')}
      </div>
      <div className="f-field">
        <label htmlFor="f-email">Work email</label>
        <input type="email" autoComplete="email" maxLength={200} {...field('email')} />
        {error('email')}
      </div>
      <div className="f-field">
        <label htmlFor="f-company">Company <span>(optional)</span></label>
        <input id="f-company" name="company" type="text" autoComplete="organization" maxLength={150} />
      </div>
      <div className="f-field">
        <label htmlFor="f-work">What work does your team dread?</label>
        <textarea rows={4} maxLength={3000} {...field('work')} />
        {error('work')}
      </div>
      <button className="btn btn-red" type="submit" aria-disabled={busy || undefined} aria-busy={busy || undefined}>
        {busy ? 'Sending…' : 'Book a free audit →'}
      </button>
      <div role="alert">
        {status === 'failed' && (
          <p className="f-err">
            That didn&apos;t send. Your answers are still here. Try again, or email{' '}
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
