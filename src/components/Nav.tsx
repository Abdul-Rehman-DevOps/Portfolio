'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { resume } from '@/lib/site';
import { requestShellOpen, useShell } from './ShellProvider';

const navItemClass =
  'inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-semibold leading-none text-zinc-300 transition-colors hover:bg-red-600 hover:text-white';

type NavEntry =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'shell'; label: 'Shell' }
  | { kind: 'resume'; label: 'Resume' };

const navEntries: NavEntry[] = [
  { kind: 'link', label: 'Home', href: '/#home' },
  { kind: 'link', label: 'About', href: '/#about' },
  { kind: 'link', label: 'Skills', href: '/#skills' },
  { kind: 'link', label: 'Experience', href: '/#experience' },
  { kind: 'link', label: 'Projects', href: '/#projects' },
  { kind: 'link', label: 'Contact', href: '/contact' },
  { kind: 'shell', label: 'Shell' },
  { kind: 'resume', label: 'Resume' },
];

export default function Nav() {
  const pathname = usePathname();
  const { openShell, isOpen } = useShell();

  function handleShellClick() {
    if (pathname !== '/') {
      requestShellOpen({ navigateHome: true });
      return;
    }
    openShell();
    window.setTimeout(() => {
      document.getElementById('portfolio-shell')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, isOpen ? 0 : 40);
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/80 to-transparent" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent"
        aria-hidden
      />

      <nav
        className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-4 sm:gap-4 sm:px-4 sm:py-5"
        aria-label="Main"
      >
        <Link
          href="/#home"
          className="group relative shrink-0 rounded-full border border-white/10 bg-black/55 px-3.5 py-2 shadow-[0_0_28px_rgba(220,38,38,0.12)] backdrop-blur-md transition-colors hover:border-red-500/35"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-red-600/15 via-transparent to-transparent opacity-80" aria-hidden />
          <span className="relative font-display text-base font-bold tracking-tight text-white sm:text-lg">
            Abdul Rehman<span className="text-red-600">.</span>
          </span>
        </Link>

        <ul className="hidden items-center rounded-full border border-red-500/20 bg-black/65 px-1.5 py-1.5 shadow-[0_0_32px_rgba(220,38,38,0.16)] backdrop-blur-md lg:flex">
          {navEntries.map((entry) => (
            <li key={entry.label} className="flex items-center">
              {entry.kind === 'link' &&
                (entry.href.startsWith('/#') ? (
                  <a href={entry.href} className={navItemClass}>
                    {entry.label}
                  </a>
                ) : (
                  <Link href={entry.href} className={navItemClass}>
                    {entry.label}
                  </Link>
                ))}
              {entry.kind === 'shell' && (
                <button type="button" onClick={handleShellClick} className={navItemClass}>
                  Shell
                </button>
              )}
              {entry.kind === 'resume' && (
                <a href={resume.href} download={resume.downloadName} className={navItemClass}>
                  Resume
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleShellClick}
            className="inline-flex h-9 items-center justify-center rounded-full border border-red-500/35 bg-black/55 px-3.5 text-xs font-semibold leading-none text-zinc-300 backdrop-blur-md transition-colors hover:border-red-500/55 hover:text-white lg:hidden"
          >
            Shell
          </button>
          <a
            href={resume.href}
            download={resume.downloadName}
            className="inline-flex h-9 items-center justify-center rounded-full border border-red-500/35 bg-black/55 px-3.5 text-xs font-semibold leading-none text-zinc-300 backdrop-blur-md transition-colors hover:border-red-500/55 hover:text-white lg:hidden"
          >
            Resume
          </a>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center justify-center rounded-full border border-red-500/35 bg-red-600 px-4 text-xs font-semibold leading-none text-white shadow-[0_0_28px_rgba(220,38,38,0.3)] transition-transform hover:-translate-y-0.5"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
