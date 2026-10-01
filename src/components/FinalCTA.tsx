'use client';

import Link from 'next/link';
import Reveal from './Reveal';
import { resume } from '@/lib/site';

export default function FinalCTA() {
  return (
    <section className="section-container section-rule" aria-label="Contact Abdul Rehman">
      <Reveal variant="scale">
        <div className="relative overflow-hidden rounded-lg border border-red-500/25 bg-black/50 p-6 shadow-[0_0_70px_rgba(127,29,29,0.2)] backdrop-blur-md sm:p-8 md:p-10">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-red-600/20 blur-3xl" aria-hidden />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-red-500">
                Engage for platform ownership
              </p>
              <h2 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-4xl">
                Need DevSecOps and cloud platform ownership that holds under production pressure?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                Open to DevOps, DevSecOps, cloud, Kubernetes, AI infrastructure, and Web3 platform
                roles where reliability, security controls, and delivery velocity all matter.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/contact"
                className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.42)] transition-transform hover:-translate-y-0.5"
              >
                Contact Abdul
              </Link>
              <a
                href={resume.href}
                download={resume.downloadName}
                className="rounded-full border border-red-500/40 bg-black/40 px-5 py-3 text-sm font-bold text-zinc-200 transition-colors hover:bg-red-600 hover:text-white"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
