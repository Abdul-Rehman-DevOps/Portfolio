'use client';

import { useEffect, useRef, useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Clock from '@/components/Clock';
import { Arrow } from '@/components/Icons';
import { profile, resume } from '@/lib/site';

const REASONS = ['Full-time role', 'Contract work', 'Consulting', 'Something else'];
const COOL_KEY = 'contact-cooldown-until';
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const readCool = () => {
  try {
    return Number(localStorage.getItem(COOL_KEY)) || 0;
  } catch {
    return 0;
  }
};

export default function ContactPage() {
  const [reason, setReason] = useState(REASONS[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [left, setLeft] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

  // one message per minute; the countdown survives a reload
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((readCool() - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const startCool = (sec: number) => {
    try {
      localStorage.setItem(COOL_KEY, String(Date.now() + sec * 1000));
    } catch {}
    setLeft(sec);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending' || left > 0) return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    const next: Errors = {};
    if (!name) next.name = 'Please add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = 'Please use a valid email so I can reply.';
    if (message.length < 10) next.message = 'A little more detail helps me reply usefully (10+ characters).';
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setState('sending');
    setMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject: reason, message, website: String(fd.get('website') || '') }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState('sent');
        setMsg(`Thanks, ${name.split(' ')[0]}. Your message is in. A confirmation is on its way to ${email}, and I usually reply within one working day.`);
        formRef.current?.reset();
        setReason(REASONS[0]);
        startCool(60);
      } else {
        setState('error');
        if (data.waitSeconds) startCool(Number(data.waitSeconds));
        setMsg(data.error || `Something went wrong. Please email ${profile.email} directly.`);
      }
    } catch {
      setState('error');
      setMsg(`Could not reach the server. Please email ${profile.email} directly.`);
    }
    window.setTimeout(() => noteRef.current?.focus(), 30);
  };

  const label = state === 'sending' ? 'Sending…' : left > 0 ? `Wait 0:${String(left).padStart(2, '0')}` : 'Send message';

  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap contact">
          <div>
            <p className="label">Contact</p>
            <h1 className="contact__title" style={{ marginTop: 18 }}>
              Open a ticket.
            </h1>
            <p className="contact__lede">
              Hiring for a senior DevOps or DevSecOps role, or need help with a platform? Tell me what you are working on and I will
              reply personally.
            </p>
            <nav className="channels mono" aria-label="Other ways to reach me">
              <a href={`mailto:${profile.email}`}>
                <span style={{ color: 'var(--mute)' }}>email</span>
                <span>{profile.email}</span>
                <Arrow />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span style={{ color: 'var(--mute)' }}>linkedin</span>
                <span>in/abdulrehman-devops</span>
                <Arrow />
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <span style={{ color: 'var(--mute)' }}>whatsapp</span>
                <span>{profile.phoneDisplay}</span>
                <Arrow />
              </a>
              <a href={resume.href} download={resume.downloadName}>
                <span style={{ color: 'var(--mute)' }}>resume</span>
                <span>{resume.downloadName}</span>
                <Arrow />
              </a>
            </nav>
          </div>

          <section className="ticket" aria-labelledby="ticket-t">
            <div className="ticket__head mono">
              <span id="ticket-t">new ticket · abdulrehman.cz</span>
              <span>
                <Clock />
              </span>
            </div>
            <form ref={formRef} onSubmit={submit} noValidate>
              <div className="two">
                <div className="field" data-bad={errors.name ? '' : undefined}>
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" autoComplete="name" maxLength={120} aria-invalid={!!errors.name} aria-describedby="name-err" />
                  <span className="err" id="name-err">{errors.name}</span>
                </div>
                <div className="field" data-bad={errors.email ? '' : undefined}>
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={180} aria-invalid={!!errors.email} aria-describedby="email-err" />
                  <span className="err" id="email-err">{errors.email}</span>
                </div>
              </div>
              <fieldset className="field">
                <legend>What is this about?</legend>
                <div className="pills" style={{ marginTop: 8 }}>
                  {REASONS.map((r) => (
                    <label key={r}>
                      <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="field" data-bad={errors.message ? '' : undefined}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  maxLength={5000}
                  placeholder="The role or the system, the timeline, and anything I should know."
                  aria-invalid={!!errors.message}
                  aria-describedby="message-err"
                />
                <span className="err" id="message-err">{errors.message}</span>
              </div>
              <div className="hp" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {msg ? (
                <p ref={noteRef} tabIndex={-1} className={`note ${state === 'sent' ? 'note--ok' : 'note--err'}`} role="status">
                  {msg}
                </p>
              ) : null}
              <div className="form__foot">
                <span className="mono" style={{ color: 'var(--mute)' }}>
                  Replies within one working day
                </span>
                <button type="submit" className="btn btn--solid" disabled={state === 'sending' || left > 0}>
                  {label} {state !== 'sending' && left === 0 ? <Arrow /> : null}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
