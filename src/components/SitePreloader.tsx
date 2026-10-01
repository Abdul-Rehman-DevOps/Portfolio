'use client';

import { useEffect, useState } from 'react';

const STATUS_STEPS = [
  'BOOTING PLATFORM',
  'LOADING INFRASTRUCTURE',
  'VERIFYING SERVICES',
  'INITIALIZING APPLICATION',
] as const;

function markPortfolioReady() {
  document.documentElement.classList.add('portfolio-ready');
}

export default function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // One-time initial/reload scroll reset only (does not run on later navigation clicks).
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    } catch {
      // ignore
    }
    window.scrollTo(0, 0);

    const onLoad = () => window.scrollTo(0, 0);
    window.addEventListener('load', onLoad, { once: true });

    const alreadyShown = window.sessionStorage.getItem('portfolio-loader-seen') === 'true';
    if (alreadyShown) {
      setVisible(false);
      markPortfolioReady();
      return () => window.removeEventListener('load', onLoad);
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduceMotion(prefersReduced);
    const showFor = prefersReduced ? 180 : 950;
    const fadeFor = prefersReduced ? 100 : 380;

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / showFor);
      setProgress(Math.round(t * 100));
      setStatusIndex(Math.min(STATUS_STEPS.length - 1, Math.floor(t * STATUS_STEPS.length)));
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);

    const leaveTimer = window.setTimeout(() => {
      setProgress(100);
      setStatusIndex(STATUS_STEPS.length - 1);
      setLeaving(true);
      markPortfolioReady();
      window.sessionStorage.setItem('portfolio-loader-seen', 'true');
      window.scrollTo(0, 0);
    }, showFor);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, showFor + fadeFor);

    // Safety: never keep the page content hidden forever
    const safetyTimer = window.setTimeout(markPortfolioReady, showFor + fadeFor + 200);

    return () => {
      window.removeEventListener('load', onLoad);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!visible) return null;

  const filled = Math.round((progress / 100) * 18);
  const bar = `${'█'.repeat(filled)}${'░'.repeat(18 - filled)}`;

  return (
    <div
      className={`site-loader fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#050505] transition-opacity duration-[380ms] ease-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      } ${reduceMotion ? 'site-loader--reduced' : ''}`}
      aria-label="Initializing Abdul Rehman portfolio"
      aria-live="polite"
      role="status"
    >
      <div className="site-loader-atmosphere" aria-hidden />
      <div className="site-loader-grid" aria-hidden />
      <div className="site-loader-scan" aria-hidden />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center px-5 text-center sm:px-6">
        <div className="site-loader-core mb-7 sm:mb-8" aria-hidden>
          <svg
            className="site-loader-svg h-[7.5rem] w-[7.5rem] sm:h-[9.5rem] sm:w-[9.5rem]"
            viewBox="0 0 160 160"
            fill="none"
          >
            <circle className="site-loader-ring site-loader-ring--outer" cx="80" cy="80" r="68" />
            <circle className="site-loader-ring site-loader-ring--mid" cx="80" cy="80" r="48" />
            <circle className="site-loader-ring site-loader-ring--inner" cx="80" cy="80" r="28" />

            <path className="site-loader-path" d="M80 12 V48" />
            <path className="site-loader-path" d="M80 112 V148" />
            <path className="site-loader-path" d="M12 80 H48" />
            <path className="site-loader-path" d="M112 80 H148" />
            <path className="site-loader-path site-loader-path--diag" d="M32 32 L56 56" />
            <path className="site-loader-path site-loader-path--diag" d="M128 32 L104 56" />
            <path className="site-loader-path site-loader-path--diag" d="M32 128 L56 104" />
            <path className="site-loader-path site-loader-path--diag" d="M128 128 L104 104" />

            <circle className="site-loader-node" cx="80" cy="12" r="2.2" />
            <circle className="site-loader-node" cx="80" cy="148" r="2.2" />
            <circle className="site-loader-node" cx="12" cy="80" r="2.2" />
            <circle className="site-loader-node" cx="148" cy="80" r="2.2" />

            <circle className="site-loader-pulse" cx="80" cy="80" r="10" />
            <circle className="site-loader-core-dot" cx="80" cy="80" r="4.5" />

            <circle className="site-loader-signal" r="2.4" />
          </svg>
        </div>

        <p className="site-loader-brand font-display text-[1.65rem] font-black tracking-tight text-white sm:text-4xl">
          ABDUL REHMAN
        </p>
        <p className="site-loader-role mt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-red-500 sm:text-[11px]">
          DevOps / DevSecOps / Cloud Engineer
        </p>

        <p className="site-loader-headline mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:mt-6 sm:text-[11px]">
          Initializing production environment
        </p>

        <p className="site-loader-status mt-2 min-h-[1.1em] font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-200 sm:text-xs">
          {STATUS_STEPS[statusIndex]}
        </p>

        <div className="site-loader-progress mt-6 w-full max-w-[17rem] sm:mt-7 sm:max-w-[19rem]">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] text-zinc-500 sm:text-[11px]">
            <span className="tracking-wider text-zinc-400">
              [<span className="text-red-500">{bar.slice(0, filled)}</span>
              <span className="text-zinc-700">{bar.slice(filled)}</span>]
            </span>
            <span className="tabular-nums text-zinc-300">{progress}%</span>
          </div>
          <div className="site-loader-track mt-2.5 h-px w-full overflow-hidden bg-white/10">
            <div
              className="site-loader-fill h-full bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.55)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <dl className="site-loader-meta mt-7 hidden w-full max-w-[19rem] grid-cols-3 gap-2 border-t border-white/5 pt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600 sm:grid sm:text-[10px]">
          <div className="text-left">
            <dt className="text-zinc-600">System</dt>
            <dd className="mt-0.5 text-zinc-400">Online</dd>
          </div>
          <div className="text-center">
            <dt className="text-zinc-600">Runtime</dt>
            <dd className="mt-0.5 text-zinc-400">Ready</dd>
          </div>
          <div className="text-right">
            <dt className="text-zinc-600">Environment</dt>
            <dd className="mt-0.5 text-zinc-400">Production</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
