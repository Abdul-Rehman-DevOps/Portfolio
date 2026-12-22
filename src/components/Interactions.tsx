'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Page behaviour, attached to the server-rendered markup and kept deliberately light:
 * reveals, typed role, counters, stack filter, menu, copy, and one scroll handler batched per frame.
 * Native scrolling only; everything is readable without JavaScript.
 */
export default function Interactions({ roles }: { roles: string[] }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const off: (() => void)[] = [];
    const listen = (t: EventTarget, ev: string, fn: EventListener, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opt);
      off.push(() => t.removeEventListener(ev, fn));
    };
    const $ = (s: string) => document.querySelector(s) as HTMLElement | null;
    const $$ = (s: string) => Array.from(document.querySelectorAll(s)) as HTMLElement[];

    /* ---------- reveals: only what starts below the first screen is hidden, and it appears just before it scrolls in ---------- */
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            el.classList.add('in');
            io.unobserve(el);
            window.setTimeout(() => el.classList.remove('pre', 'pre-w'), 1200);
          }),
        { rootMargin: '0px 0px 8% 0px', threshold: 0 },
      );
      $$('[data-rv], [data-words]').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add(el.hasAttribute('data-words') ? 'pre-w' : 'pre');
        io.observe(el);
      });
      off.push(() => {
        io.disconnect();
        $$('.pre, .pre-w').forEach((el) => el.classList.remove('pre', 'pre-w'));
      });
    }

    /* ---------- pause looping animations while their section is off-screen ---------- */
    if ('IntersectionObserver' in window) {
      const vis = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('idle', !e.isIntersecting)), { rootMargin: '100px 0px' });
      $$('#home, .belt, #process, .hero .side').forEach((el) => vis.observe(el));
      off.push(() => vis.disconnect());
    }

    /* ---------- orbit logos: every 2.4 s one badge fades out and returns as the next tool ---------- */
    type Tool = { name: string; id: string; color: string };
    const rings = $$('.spin[data-pool], .spin2[data-pool]').map((el) => {
      const pool = JSON.parse(el.dataset.pool || '[]') as Tool[];
      const slots = Array.from(el.querySelectorAll('b')) as HTMLElement[];
      return { el, pool, slots, shown: pool.slice(0, slots.length).map((x) => x.name), next: slots.length, slot: 0 };
    }).filter((r) => r.pool.length > r.slots.length);
    if (rings.length && !reduce) {
      let turn = 0;
      const swap = () => {
        if (document.hidden) return;
        const r = rings[turn++ % rings.length];
        if (r.el.closest('.idle')) return;
        let tool = r.pool[r.next % r.pool.length];
        for (let k = 0; k < r.pool.length && r.shown.includes(tool.name); k++) tool = r.pool[++r.next % r.pool.length];
        r.next++;
        const i = r.slot++ % r.slots.length;
        const b = r.slots[i];
        b.classList.add('swap');
        window.setTimeout(() => {
          const svg = b.querySelector('svg');
          const use = b.querySelector('use');
          if (use) use.setAttribute('href', `/icons.svg#${tool.id}`);
          if (svg) svg.style.color = tool.color;
          const label = b.querySelector('em');
          if (label) label.textContent = tool.name;
          b.title = tool.name;
          r.shown[i] = tool.name;
          b.classList.remove('swap');
        }, 380);
      };
      const timer = window.setInterval(swap, 2400);
      off.push(() => window.clearInterval(timer));
    }

    /* ---------- typed role ---------- */
    const typed = $('#typed');
    if (typed && !reduce) {
      let r = 0, c = roles[0].length, del = true, t = 0;
      const tick = () => {
        const w = roles[r];
        if (del) {
          c--;
          if (c <= 0) {
            del = false;
            r = (r + 1) % roles.length;
          }
        } else {
          c++;
          if (c >= roles[r].length) {
            del = true;
            typed.textContent = roles[r];
            t = window.setTimeout(tick, 2400);
            return;
          }
        }
        typed.textContent = (del ? w : roles[r]).slice(0, Math.max(0, c));
        t = window.setTimeout(tick, del ? 40 : 75);
      };
      t = window.setTimeout(tick, 2600);
      off.push(() => window.clearTimeout(t));
    }

    /* ---------- counters (the final numbers are already in the HTML) ---------- */
    if (!reduce && 'IntersectionObserver' in window) {
      const cio = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            cio.unobserve(e.target);
            const el = e.target as HTMLElement, to = Number(el.dataset.count), t0 = performance.now();
            const step = (now: number) => {
              const p = Math.min(1, (now - t0) / 1200);
              el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(Number.isInteger(to) ? 0 : 1);
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }),
        { threshold: 0.6 },
      );
      $$('[data-count]').forEach((el) => cio.observe(el));
      off.push(() => cio.disconnect());
    }

    /* ---------- stack filter ---------- */
    const filter = $('#filter');
    if (filter)
      listen(filter, 'click', (e) => {
        const b = (e.target as Element).closest('button');
        if (!b) return;
        const k = Number(b.dataset.k);
        filter.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        $$('.cat').forEach((c) => {
          const show = k === -1 || Number(c.dataset.cat) === k;
          c.classList.toggle('hide', !show);
          c.classList.remove('pre');
        });
      });

    /* ---------- mobile menu ---------- */
    const mbtn = $('#menu'), mnav = $('#mnav');
    if (mbtn && mnav) {
      const set = (open: boolean) => {
        mnav.hidden = !open;
        mbtn.setAttribute('aria-expanded', String(open));
        mbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      };
      listen(mbtn, 'click', () => set(mnav.hidden));
      listen(mnav, 'click', (e) => {
        if ((e.target as Element).closest('a')) set(false);
      });
      listen(window, 'keydown', (e) => {
        if ((e as KeyboardEvent).key === 'Escape' && !mnav.hidden) set(false);
      });
    }

    /* ---------- copy email ---------- */
    const copy = $('#copy'), mail = $('#mail');
    if (copy && mail)
      listen(copy, 'click', async () => {
        try {
          await navigator.clipboard.writeText(mail.textContent || '');
          copy.textContent = 'Copied';
        } catch {
          const r = document.createRange();
          r.selectNodeContents(mail);
          window.getSelection()?.removeAllRanges();
          window.getSelection()?.addRange(r);
          copy.textContent = 'Selected';
        }
        window.setTimeout(() => (copy.textContent = 'Copy'), 2000);
      });

    /* ---------- scroll: progress, nav, work slider, stacking cards (one batch per frame) ---------- */
    const prog = $('#prog'), nav = $('.nav'), ind = $('#links .ind');
    const links = $$('#links a') as HTMLAnchorElement[];
    const secs = links.map((a) => document.querySelector(a.getAttribute('href') || '') as HTMLElement | null);
    const hpin = $('#hpin'), htrack = $('#workgrid'), hbar = $('#hbar'), hcount = $('#hcount');
    const tl = $('#tl'), tline = $('#tlline');
    const total = htrack ? htrack.children.length : 0;
    const pinned = () => window.innerWidth > 1060 && !reduce;
    let lastOn = -1, travel = 0, queued = false, wasSolid = false, lenisActive = false;
    // page positions, measured once and again only when the layout changes
    let tops: number[] = [], pinTop = 0, pinH = 0, tlTop = 0, tlBottom = 0;
    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

    const setCount = (p: number) => {
      if (!hbar || !hcount || !total) return;
      const i = Math.min(total, Math.round(p * (total - 1)) + 1);
      hbar.style.transform = `scaleX(${Math.max(1 / total, p)})`;
      const txt = `${String(i).padStart(2, '0')}`;
      const b = hcount.querySelector('b');
      if (b && b.textContent !== txt) b.textContent = txt;
    };
    const measure = () => {
      if (hpin && htrack) {
        if (pinned()) {
          htrack.style.transform = '';
          travel = Math.max(0, htrack.scrollWidth - window.innerWidth);
          hpin.style.height = `${travel + window.innerHeight}px`;
        } else {
          travel = 0;
          hpin.style.height = '';
          htrack.style.transform = '';
        }
        pinTop = absTop(hpin);
        pinH = hpin.offsetHeight;
      }
      tops = secs.map((s) => (s ? absTop(s) : Infinity));
      if (tl) {
        tlTop = absTop(tl);
        tlBottom = tlTop + tl.offsetHeight;
      }
    };
    const update = () => {
      queued = false;
      const y = window.scrollY, vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const solid = y > 30;
      if (nav && solid !== wasSolid) {
        nav.classList.toggle('solid', solid);
        wasSolid = solid;
      }

      let k = 0;
      for (let n = 0; n < tops.length; n++) if (tops[n] - y <= vh * 0.35) k = n;
      if (k !== lastOn && ind && links[k]?.offsetWidth) {
        lastOn = k;
        links.forEach((a, n) => a.classList.toggle('on', n === k));
        ind.style.width = `${links[k].offsetWidth}px`;
        ind.style.transform = `translateX(${links[k].offsetLeft}px)`;
      }

      if (hpin && htrack && pinned() && travel) {
        const top = pinTop - y;
        if (top + pinH > 0 && top < vh) {
          const p = Math.min(1, Math.max(0, -top / travel));
          htrack.style.transform = `translate3d(${(-p * travel).toFixed(1)}px,0,0)`;
          setCount(p);
        }
      }

      if (tl && tlBottom - y > 0 && tlTop - y < vh) {
        const tr = { top: tlTop - y, height: tlBottom - tlTop };
        {
          if (window.innerWidth >= 980 && !reduce) {
            const jobs = Array.from(tl.querySelectorAll<HTMLElement>('.job'));
            for (let i = 0; i < jobs.length - 1; i++) {
              const c = jobs[i].firstElementChild as HTMLElement;
              const top = 96 + i * 18, h = c.offsetHeight;
              const o = Math.min(1, Math.max(0, (top + h - jobs[i + 1].getBoundingClientRect().top) / h));
              c.style.transform = o ? `scale(${(1 - o * 0.04).toFixed(4)})` : '';
            }
          } else if (tline) {
            tline.style.transform = `scaleY(${reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.7 - tr.top) / tr.height)).toFixed(3)})`;
          }
        }
      }
    };
    const onScroll = () => {
      if (lenisActive) return; // Lenis drives updates in the same frame it moves the page
      if (!queued) {
        queued = true;
        update();
      }
    };
    const onResize = () => {
      lastOn = -1;
      measure();
      onScroll();
    };
    listen(window, 'scroll', onScroll, { passive: true });
    listen(window, 'resize', onResize);
    listen(window, 'load', onResize);
    if (htrack)
      listen(htrack, 'scroll', () => {
        if (!pinned()) setCount(htrack.scrollLeft / Math.max(1, htrack.scrollWidth - htrack.clientWidth));
      }, { passive: true });
    measure();
    update();
    if ('ResizeObserver' in window) {
      let lastH = 0;
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight;
        if (h !== lastH) {
          lastH = h;
          measure();
          onScroll();
        }
      });
      ro.observe(document.body);
      off.push(() => ro.disconnect());
    }
    const late = window.setTimeout(onResize, 700);
    off.push(() => window.clearTimeout(late));

    /* ---------- controlled smooth scrolling (mouse wheel and trackpad; touch stays native) ----------
       Each wheel step is capped and the scroll can only run a short way ahead of where it is,
       so even a hard flick glides at a steady, readable speed instead of jumping. */
    let lenis: Lenis | null = null;
    if (!reduce) {
      const STEP = 100; // largest distance one wheel event may add
      const AHEAD = () => window.innerHeight * 0.85; // furthest the target may lead the current position
      const l = new Lenis({
        lerp: 0.075,
        wheelMultiplier: 0.8,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: true,
        virtualScroll: (d) => {
          if (d.event.type.includes('touch')) return true;
          d.deltaY = Math.max(-STEP, Math.min(STEP, d.deltaY));
          const lead = l.targetScroll - l.animatedScroll;
          // the further the scroll already runs ahead, the less each new wheel step adds (no hard stop)
          const ahead = d.deltaY > 0 ? lead : -lead;
          if (ahead > 0) d.deltaY *= Math.max(0, 1 - ahead / AHEAD());
          return true;
        },
      });
      lenis = l;
      lenisActive = true;
      l.on('scroll', () => {
        queued = false;
        update();
      });
      off.push(() => l.destroy());
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => l.resize());
        ro.observe(document.body);
        off.push(() => ro.disconnect());
      }
    }
    listen(document, 'click', (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute('href') || '';
      const el = hash.length > 1 ? (document.querySelector(hash) as HTMLElement | null) : null;
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: hash === '#home' ? 0 : -70, duration: 1.1, easing: (x: number) => 1 - Math.pow(1 - x, 3) });
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', hash);
    });

    return () => off.forEach((f) => f());
  }, [roles]);

  return null;
}
