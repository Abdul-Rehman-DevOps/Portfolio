'use client';

import Link from 'next/link';

const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/contact' },
];

export default function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 py-4 sm:px-4 sm:py-5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-4" aria-label="Main">
        <Link href="/#home" className="shrink-0 font-display text-base font-bold tracking-tight text-white sm:text-lg">
          Abdul Rehman<span className="text-red-600">.</span>
        </Link>

        <ul className="hidden rounded-full border border-red-500/20 bg-black/60 px-3 py-2 shadow-[0_0_32px_rgba(220,38,38,0.16)] backdrop-blur-md md:flex">
          {navItems.map((item) => (
            <li key={item.label}>
              {item.href.startsWith('/#') ? (
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-red-600 hover:text-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-red-600 hover:text-white"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="rounded-full border border-red-500/35 bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_28px_rgba(220,38,38,0.3)] transition-transform hover:-translate-y-0.5"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
