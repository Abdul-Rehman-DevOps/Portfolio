'use client';

import { useEffect, useRef, useState } from 'react';
import Clock from '@/components/Clock';
import Split from '@/components/Split';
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
      (e.currentTarget.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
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
        setMsg(`Thank you, ${name.split(' ')[0]}. Your message is in, and a confirmation is on its way to ${email}. I usually reply within one working day.`);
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
    <div className="phead wrap">
      <div className="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <Split as="h1" parts={['Let’s ', { text: 'talk.', className: 'serif grad' }]} />
          <p className="phead__lede" data-rv style={{ ['--d' as string]: 3 }}>
            Hiring for a senior DevOps or DevSecOps role, or planning work on a platform? Tell me about the team, the system and the
            timeline. Every message is read and answered personally.
          </p>
          <nav className="channels mono" aria-label="Other ways to reach me" data-rv style={{ ['--d' as string]: 4 }}>
            <a href={`mailto:${profile.email}`}>
              <span>email</span>
              <span>{profile.email}</span>
              <Arrow />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <span>linkedin</span>
              <span>in/abdulrehman-devops</span>
              <Arrow />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <span>whatsapp</span>
              <span>{profile.phoneDisplay}</span>
              <Arrow />
            </a>
            <a href={resume.href} download={resume.downloadName}>
              <span>resume</span>
              <span>{resume.downloadName}</span>
              <Arrow />
            </a>
          </nav>
        </div>

        <section className="ticket spot" aria-labelledby="ticket-t" data-rv style={{ ['--d' as string]: 2 }}>
          <div className="ticket__head mono">
            <span id="ticket-t">New message</span>
            <span>
              Islamabad · <Clock />
            </span>
          </div>
          <form ref={formRef} onSubmit={submit} noValidate>
            <div className="two">
              <div className="field" data-bad={errors.name ? '' : undefined}>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" autoComplete="name" maxLength={120} aria-invalid={!!errors.name} aria-describedby="name-err" />
                <span className="err" id="name-err">
                  {errors.name}
                </span>
              </div>
              <div className="field" data-bad={errors.email ? '' : undefined}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={180} aria-invalid={!!errors.email} aria-describedby="email-err" />
                <span className="err" id="email-err">
                  {errors.email}
                </span>
              </div>
            </div>
            <fieldset className="field">
              <legend>What is this about?</legend>
              <div className="pills">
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
              <span className="err" id="message-err">
                {errors.message}
              </span>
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
                Usually replies within one working day
              </span>
              <button type="submit" className="btn btn--primary" disabled={state === 'sending' || left > 0}>
                {label} {state !== 'sending' && left === 0 ? <Arrow /> : null}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
