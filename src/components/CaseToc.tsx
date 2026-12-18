'use client';

import { useEffect, useState } from 'react';

const ITEMS = [
  ['context', 'Context'],
  ['challenge', 'Challenge'],
  ['work', 'What I did'],
  ['outcome', 'Outcome'],
  ['stack', 'Stack'],
] as const;

type LenisLike = { scrollTo: (t: Element, o: object) => void };

/** Sticky contents for a case study; highlights the section in view. */
export default function CaseToc() {
  const [on, setOn] = useState('context');
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)), {
      rootMargin: '-40% 0px -55% 0px',
    });
    ITEMS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -100 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <nav className="case-toc mono" aria-label="On this page">
      {ITEMS.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={on === id ? 'on' : undefined} onClick={(e) => go(e, id)}>
          {label}
        </a>
      ))}
    </nav>
  );
}
