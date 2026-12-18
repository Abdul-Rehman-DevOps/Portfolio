'use client';

import { openShell } from '@/components/Nav';
import { Terminal } from '@/components/Icons';

export default function HeroShell() {
  return (
    <button type="button" className="btn btn--ghost" onClick={openShell}>
      <Terminal />
      Open the shell
    </button>
  );
}
