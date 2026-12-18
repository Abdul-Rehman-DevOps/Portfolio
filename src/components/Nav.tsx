'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Close, Menu, Moon, Sun, Terminal } from '@/components/Icons';

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#releases', label: 'Experience' },
  { href: '/#systems', label: 'Systems' },
  { href: '/#stack', label: 'Stack' },
  { href: '/contact', label: 'Contact' },
];

export function openShell() {
  window.dispatchEvent(new CustomEvent('shell:open'));
}

export function toggleTheme() {
  const d = document.documentElement;
  const dark = d.dataset.theme ? d.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  const next = dark ? 'light' : 'dark';
  d.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {}
}

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`nav${stuck || open ? ' is-stuck' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap nav__in">
        <Link href="/" className="nav__brand" aria-label="Abdul Rehman, home">
          <span className="nav__mark" aria-hidden="true">AR</span>
          Abdul Rehman
        </Link>
        <nav className="nav__links" id="site-menu" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={path === l.href ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav__tools">
          <button type="button" className="shell-btn" onClick={openShell} aria-label="Open the shell">
            <Terminal />
            <span>Shell</span>
            <kbd>/</kbd>
          </button>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
            <Moon className="t-light" />
            <Sun className="t-dark" />
          </button>
          <Link href="/contact" className="btn btn--solid nav__cta">Get in touch</Link>
          <button
            type="button"
            className="icon-btn nav__menu"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
