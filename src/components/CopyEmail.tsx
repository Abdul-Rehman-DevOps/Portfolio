'use client';

import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
      window.setTimeout(() => setState('idle'), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      <span>{email}</span>
      <span>{state === 'copied' ? 'Copied' : 'Copy'}</span>
    </button>
  );
}
