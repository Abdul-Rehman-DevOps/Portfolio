'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';

const EMAIL = 'abdulrehman.devops@gmail.com';
const COOLDOWN_MS = 2 * 60 * 1000;
const SUCCESS_MS = 3000;
const STORAGE_KEY = 'portfolio-contact-last-sent';

type Status = 'idle' | 'sending' | 'success' | 'error';

function getRemainingCooldown(now = Date.now()) {
  if (typeof window === 'undefined') return 0;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return 0;
  const last = Number(raw);
  if (!Number.isFinite(last)) return 0;
  return Math.max(0, COOLDOWN_MS - (now - last));
}

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [cooldownLeft, setCooldownLeft] = useState(0);

  useEffect(() => {
    setCooldownLeft(getRemainingCooldown());
    const timer = window.setInterval(() => {
      setCooldownLeft(getRemainingCooldown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (status !== 'success') return;
    const timer = window.setTimeout(() => setStatus('idle'), SUCCESS_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const cooldownLabel = useMemo(() => {
    if (cooldownLeft <= 0) return '';
    const totalSec = Math.ceil(cooldownLeft / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins > 0) return `${mins}m ${secs.toString().padStart(2, '0')}s`;
    return `${secs}s`;
  }, [cooldownLeft]);

  const blocked = status === 'sending' || cooldownLeft > 0;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (blocked) return;

    const remaining = getRemainingCooldown();
    if (remaining > 0) {
      setCooldownLeft(remaining);
      setError('Please wait 2 minutes before sending again.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to send message.');
      }

      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
      setCooldownLeft(COOLDOWN_MS);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to send message.');
    }
  }

  return (
    <>
      <Nav />
      <main
        className="flex min-h-[100dvh] flex-col justify-center px-4 pb-20 pt-20 sm:px-5 md:px-6"
        role="main"
      >
        <div className="mx-auto w-full max-w-2xl animate-fade-in-up">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-red-500">Contact</p>
          <h1 className="mb-1.5 font-display text-2xl font-black tracking-tight text-heading sm:text-3xl">
            Discuss platform, cloud, or DevSecOps work.
          </h1>
          <p className="mb-4 max-w-prose text-sm leading-relaxed text-subtle">
            Open to DevOps, DevSecOps, multi-cloud Kubernetes, CI/CD security, AI/GPU platforms, and Web3 infrastructure roles.
          </p>

          <div className="card-surface relative mb-4 overflow-hidden p-4 sm:p-5">
            {status === 'success' && (
              <div className="contact-success-overlay" role="status" aria-live="polite">
                <div className="contact-success-burst" aria-hidden />
                <div className="contact-success-card">
                  <div className="contact-success-check" aria-hidden>
                    ✓
                  </div>
                  <p className="text-lg font-bold text-white">Message sent</p>
                  <p className="mt-1 text-sm text-zinc-300">Thanks — Abdul will get your email shortly.</p>
                </div>
              </div>
            )}

            <h2 className="mb-3 text-base font-semibold text-heading">Send a message</h2>
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-xs font-medium text-subtle">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="form-input !py-2.5"
                    required
                    disabled={blocked}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-xs font-medium text-subtle">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-input !py-2.5"
                    required
                    disabled={blocked}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1 block text-xs font-medium text-subtle">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Kubernetes platform / DevSecOps engagement"
                  className="form-input !py-2.5"
                  disabled={blocked}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-xs font-medium text-subtle">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the environment, constraints, and what you need owned…"
                  className="form-input min-h-[72px] resize-none !py-2.5"
                  required
                  disabled={blocked}
                />
              </div>

              {status === 'error' && error && (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}

              {cooldownLeft > 0 && status !== 'success' && (
                <p className="text-sm text-zinc-400">
                  Please wait <span className="font-mono text-red-400">{cooldownLabel}</span> before sending
                  again.
                </p>
              )}

              <button
                type="submit"
                disabled={blocked}
                className="w-full rounded-full bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.35)] transition-colors duration-200 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending'
                  ? 'Sending...'
                  : cooldownLeft > 0
                    ? `Wait ${cooldownLabel}`
                    : 'Send to Abdul Rehman'}
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href={`mailto:${EMAIL}`} className="text-red-500 transition-colors hover:text-red-400">
              {EMAIL}
            </a>
            <a href="tel:+923039692131" className="text-red-500 transition-colors hover:text-red-400">
              0303-9692131
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-rehman-a197a32b5/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 transition-colors hover:text-red-400"
            >
              LinkedIn
            </a>
            <Link href="/" className="text-subtle transition-colors hover:text-white">
              Back home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
