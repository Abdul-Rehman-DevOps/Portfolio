'use client';

import { useEffect, useState } from 'react';

function markPortfolioReady() {
  document.documentElement.classList.add('portfolio-ready');
}

export default function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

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

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showFor = reduceMotion ? 180 : 950;
    const fadeFor = reduceMotion ? 100 : 380;

    const leaveTimer = window.setTimeout(() => {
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
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#050505] transition-opacity duration-300 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading Abdul Rehman portfolio"
      role="status"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent_34%),linear-gradient(180deg,#050505_0%,#130707_50%,#050505_100%)]" />
      <div className="absolute h-[26rem] w-[26rem] rounded-full border border-red-500/20 shadow-[0_0_120px_rgba(220,38,38,0.25)]" />
      <div className="absolute h-[18rem] w-[18rem] rounded-full border border-red-500/20" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="site-loader-text">
          Abdul Rehman<span className="text-red-600">.</span>
        </h1>
        <div className="mt-7 h-px w-56 overflow-hidden rounded-full bg-white/10">
          <div className="site-loader-line h-full w-full rounded-full bg-red-500 shadow-[0_0_28px_rgba(220,38,38,0.75)]" />
        </div>
      </div>
    </div>
  );
}
