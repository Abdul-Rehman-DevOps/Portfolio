'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Close, Menu, Terminal } from '@/components/Icons';
import { openShell } from '@/components/CommandPalette';
import { profile, resume } from '@/lib/site';

export const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/stack', label: 'Stack' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const isActive = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 12);
      // hide while reading downwards, show again on any upward scroll
      setHidden(y > 240 && y > last.current + 2);
      if (y < last.current - 2 || y < 240) setHidden(false);
      last.current = y;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [path]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('scroll:lock', { detail: open }));
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <header className={`nav${solid || open ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <div className="wrap nav__in">
          <Link href="/" className="brand" aria-label="Abdul Rehman, home">
            <span className="brand__mark" aria-hidden="true">
              AR
            </span>
            <span>
              Abdul Rehman
              <small>DevOps &amp; DevSecOps</small>
            </span>
          </Link>
          <nav className="nav__links" aria-label="Main">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(path, l.href) ? 'page' : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="nav__tools">
            <button type="button" className="shell-btn" onClick={openShell} aria-label="Open the command shell">
              <Terminal />
              <span>Shell</span>
              <kbd>/</kbd>
            </button>
            <Link href="/contact" className="btn btn--primary nav__cta">
              Let’s talk
            </Link>
            <button
              type="button"
              className="icon-btn nav__burger"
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
      <div className={`menu${open ? ' is-open' : ''}`} id="site-menu" aria-hidden={!open}>
        <ol>
          {[{ href: '/', label: 'Home' }, ...LINKS].map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                tabIndex={open ? 0 : -1}
                style={{ ['--i' as string]: i }}
                aria-current={(l.href === '/' ? path === '/' : isActive(path, l.href)) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ol>
        <div className="menu__foot mono">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
          <a href={resume.href} download={resume.downloadName} tabIndex={open ? 0 : -1}>
            Download resume
          </a>
        </div>
      </div>
    </>
  );
}
