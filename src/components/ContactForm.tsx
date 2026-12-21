'use client';

import { useEffect, useRef, useState } from 'react';

const TOPICS = ['Full-time role', 'Contract work', 'Consulting', 'Something else'];
const COOL_KEY = 'contact-cooldown-until';
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const readCool = () => {
  try {
    return Number(localStorage.getItem(COOL_KEY)) || 0;
  } catch {
    return 0;
  }
};

/** Sends to /api/contact. One message per minute, enforced here and on the server. */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [note, setNote] = useState('');
  const [left, setLeft] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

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
    if (message.length < 10) next.message = 'A little more detail helps me reply (10+ characters).';
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setState('sending');
    setNote('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject: String(fd.get('topic') || ''), message, website: String(fd.get('website') || '') }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState('sent');
        setNote(`Thank you, ${name.split(' ')[0]}. Your message is in, and a confirmation is on its way to ${email}.`);
        form.current?.reset();
        startCool(60);
      } else {
        setState('error');
        if (data.waitSeconds) startCool(Number(data.waitSeconds));
        setNote(data.error || 'Something went wrong. Please email abdulrehman.devops@gmail.com directly.');
      }
    } catch {
      setState('error');
      setNote('Could not reach the server. Please email abdulrehman.devops@gmail.com directly.');
    }
    window.setTimeout(() => noteRef.current?.focus(), 30);
  };

  const label = state === 'sending' ? 'Sending…' : left > 0 ? `Wait 0:${String(left).padStart(2, '0')}` : 'Send message';

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate data-rv style={{ ['--i' as string]: 1 }}>
      <h3>Send a message</h3>
      <div className="two">
        <div className="field" data-bad={errors.name ? '' : undefined}>
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" autoComplete="name" maxLength={120} placeholder="Jane Smith" aria-invalid={!!errors.name} aria-describedby="e-name" />
          <span className="err" id="e-name">{errors.name}</span>
        </div>
        <div className="field" data-bad={errors.email ? '' : undefined}>
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" maxLength={180} placeholder="jane@company.com" aria-invalid={!!errors.email} aria-describedby="e-email" />
          <span className="err" id="e-email">{errors.email}</span>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-topic">What is it about?</label>
        <select id="f-topic" name="topic" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field" data-bad={errors.message ? '' : undefined}>
        <label htmlFor="f-msg">Message</label>
        <textarea id="f-msg" name="message" maxLength={5000} placeholder="The role or the system, the timeline, and anything I should know." aria-invalid={!!errors.message} aria-describedby="e-msg" />
        <span className="err" id="e-msg">{errors.message}</span>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-web">Website</label>
        <input id="f-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {note ? (
        <p ref={noteRef} tabIndex={-1} className={`formnote${state === 'sent' ? '' : ' bad'}`} role="status">
          {note}
        </p>
      ) : null}
      {left > 0 ? (
        <div className="cooldown" role="timer" aria-live="off">
          <div className="cooldown__row">
            <span>You can send another message in</span>
            <b>0:{String(left).padStart(2, '0')}</b>
          </div>
          <div className="cooldown__bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${left / 60})` }} />
          </div>
        </div>
      ) : null}
      <div className="form__foot">
        <small>You get a confirmation email. One message per minute.</small>
        <button className="btn btn--red" type="submit" disabled={state === 'sending' || left > 0}>
          {label}
        </button>
      </div>
    </form>
  );
}
