'use client';

import { useState } from 'react';
import { services } from '@/lib/services';
import { products } from '@/lib/products';
import { ArrowRight, Check } from './Icon';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const interests = [
  { group: 'IT services', options: services.map((s) => s.title) },
  { group: 'Product platforms', options: products.map((p) => p.name) },
];

const field =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-300 transition-colors focus:border-brand-400 focus:outline-none';
const label = 'mb-2 block text-xs font-semibold tracking-[0.1em] text-ink-500 uppercase';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus('sending');
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? 'Something went wrong.');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start rounded-2xl border border-line bg-white p-10 shadow-soft">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-500/15 text-accent-600">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-semibold">Message received.</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
          Thank you — we will get back to you shortly to arrange your consultation or demo. If it is
          urgent, call us directly on either number listed.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 text-sm font-semibold text-brand-700 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-7 shadow-soft md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full name *
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Company
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            className={field}
            placeholder="Company name"
          />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91 " />
        </div>
        <div>
          <label htmlFor="interest" className={label}>
            What are you interested in?
          </label>
          <select id="interest" name="interest" className={field} defaultValue="">
            <option value="">Not sure yet</option>
            {interests.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enquiry" className={label}>
            Type of enquiry
          </label>
          <select id="enquiry" name="enquiry" className={field} defaultValue="">
            <option value="">Select one</option>
            <option value="Free consultation">Free consultation</option>
            <option value="Live product demo">Live product demo</option>
            <option value="Quote for a project">Quote for a project</option>
            <option value="Annual Maintenance Contract">Annual Maintenance Contract</option>
            <option value="Custom development">Custom development</option>
            <option value="Something else">Something else</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className={label}>
          Tell us what is slowing your business down *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder="Describe the process that costs you the most time right now, and any deadline that matters."
        />
      </div>

      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-line-strong accent-brand-600"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-ink-500">
          I agree that Nizam Business Solutions may store and process this information in order to
          respond to my enquiry. We never sell or share contact data.
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-9"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
        {status === 'sending' ? null : (
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>

      <p className="mt-4 text-xs text-ink-400">
        Prefer to talk first? Call either number and ask for a free consultation.
      </p>
    </form>
  );
}
