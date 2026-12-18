'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Site-wide motion: Lenis smooth scroll driven by the GSAP ticker, scroll reset on route change,
 * reveal-on-view for [data-rv] and .split, pointer spotlight on .spot, and magnetic .mag wrappers.
 */
export default function Motion() {
  const path = usePathname();

  // smooth scroll + GSAP (once)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const lock = (e: Event) => ((e as CustomEvent).detail ? lenis.stop() : lenis.start());
    window.addEventListener('scroll:lock', lock);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll:lock', lock);
      lenis.destroy();
    };
  }, []);

  // new page: back to top, re-measure triggers, observe reveals
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!window.location.hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]:not(.in), .split:not(.in)'));
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
      );
      els.forEach((el) => io!.observe(el));
    } else els.forEach((el) => el.classList.add('in'));
    const r = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    const r2 = window.setTimeout(() => ScrollTrigger.refresh(), 1400);
    return () => {
      io?.disconnect();
      window.clearTimeout(r);
      window.clearTimeout(r2);
    };
  }, [path]);

  // spotlight + magnetic (delegated, fine pointers only)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let magEl: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const spot = t?.closest?.('.spot') as HTMLElement | null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const mag = t?.closest?.('.mag') as HTMLElement | null;
      if (magEl && magEl !== mag) magEl.style.transform = '';
      magEl = mag;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.32;
        mag.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };
    const leave = () => {
      if (magEl) magEl.style.transform = '';
      magEl = null;
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return null;
}
