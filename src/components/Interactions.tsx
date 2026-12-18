'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * All page motion and small behaviours, attached to the server-rendered markup.
 * Everything is readable without it; with reduced motion only the non-animated parts run.
 */
export default function Interactions({ roles }: { roles: string[] }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window, ev: K, fn: (e: WindowEventMap[K]) => void, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn as EventListener, opt);
      off.push(() => t.removeEventListener(ev, fn as EventListener));
    };
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T | null;
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[];
    let alive = true;
    off.push(() => {
      alive = false;
    });

    /* ---------- intro loader, once per visit ---------- */
    let seen = '1';
    try {
      seen = sessionStorage.getItem('ar-seen') || '';
      sessionStorage.setItem('ar-seen', '1');
    } catch {}
    if (!reduce && !seen) {
      const l = document.createElement('div');
      l.className = 'loader';
      l.setAttribute('aria-hidden', 'true');
      l.innerHTML = '<div><i>AR</i><b><span></span></b><small>Loading portfolio</small></div>';
      document.body.appendChild(l);
      const t1 = window.setTimeout(() => l.classList.add('done'), 1150);
      const t2 = window.setTimeout(() => l.remove(), 2200);
      off.push(() => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        l.remove();
      });
    }

    /* ---------- custom cursor ---------- */
    if (fine && !reduce) {
      const dot = $('.cur-dot'), ring = $('.cur-ring');
      if (dot && ring) {
        let x = -100, y = -100, rx = -100, ry = -100;
        on(window, 'pointermove', (e) => {
          x = e.clientX;
          y = e.clientY;
          document.documentElement.classList.add('cur-on');
          const t = e.target as Element | null;
          ring.classList.toggle('big', !!t?.closest?.('a,button,.chip,input,textarea,select,label'));
        }, { passive: true });
        const loop = () => {
          if (!alive) return;
          rx += (x - rx) * 0.2;
          ry += (y - ry) * 0.2;
          dot.style.transform = `translate3d(${x}px,${y}px,0)`;
          ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
      }
    }

    /* ---------- hero network ---------- */
    const canvas = $<HTMLCanvasElement>('#net'), hero = $('#home');
    if (canvas && hero) {
      const g = canvas.getContext('2d')!;
      let W = 0, H = 0, mx = -999, my = -999, visible = true;
      let pts: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
      const size = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = hero.offsetWidth;
        H = hero.offsetHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(Math.min(80, (W * H) / 17000));
        pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.5 + 0.6 }));
      };
      size();
      on(window, 'resize', size);
      const move = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
      };
      const leave = () => (mx = my = -999);
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', leave);
      const vio = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      vio.observe(hero);
      off.push(() => {
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', leave);
        vio.disconnect();
      });
      const draw = () => {
        if (!alive) return;
        if (visible) {
          g.clearRect(0, 0, W, H);
          for (const p of pts) {
            if (!reduce) {
              p.x += p.vx;
              p.y += p.vy;
              if (p.x < 0 || p.x > W) p.vx *= -1;
              if (p.y < 0 || p.y > H) p.vy *= -1;
            }
            const near = Math.hypot(p.x - mx, p.y - my) < 120;
            g.beginPath();
            g.arc(p.x, p.y, p.r + (near ? 1.2 : 0), 0, 7);
            g.fillStyle = near ? 'rgba(255,95,95,.95)' : 'rgba(239,29,29,.5)';
            g.fill();
          }
          for (let i = 0; i < pts.length; i++)
            for (let j = i + 1; j < pts.length; j++) {
              const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < 130) {
                const near = Math.hypot((a.x + b.x) / 2 - mx, (a.y + b.y) / 2 - my) < 140;
                g.strokeStyle = `rgba(239,29,29,${(1 - d / 130) * (near ? 0.5 : 0.16)})`;
                g.lineWidth = near ? 1.1 : 0.7;
                g.beginPath();
                g.moveTo(a.x, a.y);
                g.lineTo(b.x, b.y);
                g.stroke();
              }
            }
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }

    /* ---------- portrait tilt, magnetic buttons, card tilt + spotlight ---------- */
    if (fine && !reduce) {
      const orb = $('#orb'), side = orb?.parentElement;
      if (orb && side) {
        const mv = (e: PointerEvent) => {
          const r = side.getBoundingClientRect();
          orb.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 12}deg)`;
        };
        const lv = () => (orb.style.transform = '');
        side.addEventListener('pointermove', mv);
        side.addEventListener('pointerleave', lv);
        off.push(() => {
          side.removeEventListener('pointermove', mv);
          side.removeEventListener('pointerleave', lv);
        });
      }
      $$('.magnet').forEach((b) => {
        const mv = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const lv = () => (b.style.transform = '');
        b.addEventListener('pointermove', mv);
        b.addEventListener('pointerleave', lv);
        off.push(() => {
          b.removeEventListener('pointermove', mv);
          b.removeEventListener('pointerleave', lv);
        });
      });
      on(window, 'pointermove', (e) => {
        const t = e.target as Element | null;
        const c = t?.closest?.('.spot') as HTMLElement | null;
        if (c) {
          const r = c.getBoundingClientRect();
          const x = e.clientX - r.left, y = e.clientY - r.top;
          c.style.setProperty('--mx', `${x}px`);
          c.style.setProperty('--my', `${y}px`);
          if (c.classList.contains('tilt')) {
            c.style.setProperty('--rx', `${(-(y / r.height - 0.5) * 6).toFixed(2)}deg`);
            c.style.setProperty('--ry', `${((x / r.width - 0.5) * 6).toFixed(2)}deg`);
          }
        }
      }, { passive: true });
      const reset = (e: Event) => {
        const c = (e.target as Element)?.closest?.('.tilt') as HTMLElement | null;
        if (c && !c.contains((e as PointerEvent).relatedTarget as Node)) {
          c.style.setProperty('--rx', '0deg');
          c.style.setProperty('--ry', '0deg');
        }
      };
      document.addEventListener('pointerout', reset);
      off.push(() => document.removeEventListener('pointerout', reset));
    }

    /* ---------- reveals: only what starts below the first screen is hidden ---------- */
    let io: IntersectionObserver | null = null;
    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              const el = e.target;
              el.classList.add('in');
              io?.unobserve(el);
              // once the entrance has finished, drop the reveal classes so hover effects respond instantly
              window.setTimeout(() => el.classList.remove('pre', 'pre-w'), 2100);
            }
          }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
      );
      $$('[data-rv], [data-words]').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
        el.classList.add(el.hasAttribute('data-words') ? 'pre-w' : 'pre');
        io!.observe(el);
      });
      off.push(() => {
        io?.disconnect();
        $$('.pre, .pre-w').forEach((el) => el.classList.remove('pre', 'pre-w'));
      });
    }

    /* ---------- typed role ---------- */
    const typed = $('#typed');
    if (typed && !reduce) {
      let r = 0, c = roles[0].length, del = true, t = 0;
      const tick = () => {
        if (!alive) return;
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
            t = window.setTimeout(tick, 2300);
            return;
          }
        }
        typed.textContent = (del ? w : roles[r]).slice(0, Math.max(0, c));
        t = window.setTimeout(tick, del ? 38 : 72);
      };
      t = window.setTimeout(tick, 2800);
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
            const step = (t: number) => {
              const p = Math.min(1, (t - t0) / 1400);
              el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4))));
              if (p < 1 && alive) requestAnimationFrame(step);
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
    if (filter) {
      const click = (e: Event) => {
        const b = (e.target as Element).closest('button') as HTMLButtonElement | null;
        if (!b) return;
        const k = Number(b.dataset.k);
        filter.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        $$('.cat').forEach((c) => {
          const show = k === -1 || Number(c.dataset.cat) === k;
          c.classList.toggle('hide', !show);
          if (show) {
            c.classList.remove('pre', 'flash');
            c.classList.add('in');
            void c.offsetWidth;
            c.classList.add('flash');
          }
        });
        if (lenis) lenis.resize();
      };
      filter.addEventListener('click', click);
      off.push(() => filter.removeEventListener('click', click));
    }

    /* ---------- mobile menu ---------- */
    const mbtn = $('#menu'), mnav = $('#mnav');
    if (mbtn && mnav) {
      const toggle = () => {
        const open = mnav.hidden;
        mnav.hidden = !open;
        mbtn.setAttribute('aria-expanded', String(open));
        mbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      };
      const close = (e: Event) => {
        if ((e.target as Element).closest('a')) {
          mnav.hidden = true;
          mbtn.setAttribute('aria-expanded', 'false');
          mbtn.setAttribute('aria-label', 'Open menu');
        }
      };
      const esc = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && !mnav.hidden) toggle();
      };
      mbtn.addEventListener('click', toggle);
      mnav.addEventListener('click', close);
      on(window, 'keydown', esc);
      off.push(() => {
        mbtn.removeEventListener('click', toggle);
        mnav.removeEventListener('click', close);
      });
    }

    /* ---------- copy email ---------- */
    const copy = $('#copy'), mail = $('#mail');
    if (copy && mail) {
      const click = async () => {
        try {
          await navigator.clipboard.writeText(mail.textContent || '');
          copy.textContent = 'Copied';
        } catch {
          const r = document.createRange();
          r.selectNodeContents(mail);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(r);
          copy.textContent = 'Selected';
        }
        window.setTimeout(() => (copy.textContent = 'Copy'), 2000);
      };
      copy.addEventListener('click', click);
      off.push(() => copy.removeEventListener('click', click));
    }

    /* ---------- scroll-driven motion ---------- */
    const prog = $('#prog'), ind = $('#links .ind'), navEl = $('.nav');
    const links = $$<HTMLAnchorElement>('#links a');
    const secs = links.map((a) => document.querySelector(a.getAttribute('href') || '') as HTMLElement | null);
    const heroText = $('.hero__grid > div:first-child'), heroSide = $('.hero .side');
    const hpin = $('#hpin'), htrack = $('#workgrid'), hbar = $('#hbar'), hcount = $('#hcount');
    const tl = $('#tl'), tline = $('#tlline');
    const total = htrack ? htrack.children.length : 0;
    const hMode = () => window.innerWidth > 1060 && !reduce;
    let lastOn = -1;

    const setH = (p: number) => {
      if (!hbar || !hcount || !total) return;
      const i = Math.min(total, Math.round(p * (total - 1)) + 1);
      hbar.style.transform = `scaleX(${Math.max(1 / total, p)})`;
      hcount.innerHTML = `<b>${String(i).padStart(2, '0')}</b> / ${String(total).padStart(2, '0')}`;
    };
    const sizeH = () => {
      if (!hpin || !htrack) return;
      if (hMode()) hpin.style.height = `${htrack.scrollWidth - window.innerWidth + window.innerHeight}px`;
      else {
        hpin.style.height = '';
        htrack.style.transform = '';
      }
    };
    const onScroll = () => {
      const y = window.scrollY, vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      navEl?.classList.toggle('solid', y > 30);

      let k = 0;
      secs.forEach((s, n) => {
        if (s && s.getBoundingClientRect().top <= vh * 0.35) k = n;
      });
      if (k !== lastOn && links[k]?.offsetWidth && ind) {
        lastOn = k;
        links.forEach((a, n) => a.classList.toggle('on', n === k));
        ind.style.width = `${links[k].offsetWidth}px`;
        ind.style.transform = `translateX(${links[k].offsetLeft}px)`;
      }

      if (!reduce && heroText && heroSide && y < vh * 1.3) {
        heroText.style.transform = `translate3d(0,${y * 0.16}px,0)`;
        heroText.style.opacity = String(Math.max(0, 1 - y / (vh * 0.95)));
        heroSide.style.transform = `translate3d(0,${y * 0.08}px,0) scale(${1 - Math.min(0.08, y / 9000)})`;
      }

      if (hpin && htrack) {
        if (hMode()) {
          const dist = hpin.offsetHeight - vh;
          const p = Math.min(1, Math.max(0, -hpin.getBoundingClientRect().top / Math.max(1, dist)));
          htrack.style.transform = `translate3d(${-p * (htrack.scrollWidth - window.innerWidth)}px,0,0)`;
          setH(p);
        }
      }

      if (tl) {
        if (window.innerWidth >= 980 && !reduce) {
          const jobs = Array.from(tl.querySelectorAll<HTMLElement>('.job'));
          jobs.forEach((j, i) => {
            const c = j.querySelector<HTMLElement>('.card');
            if (!c) return;
            const nx = jobs[i + 1];
            if (!nx) {
              c.style.transform = '';
              c.style.filter = '';
              return;
            }
            const top = 96 + i * 18, h = c.offsetHeight;
            const o = Math.min(1, Math.max(0, (top + h - nx.getBoundingClientRect().top) / h));
            c.style.transform = `scale(${1 - o * 0.05})`;
            c.style.filter = `brightness(${1 - o * 0.07})`;
          });
        } else if (tline) {
          const r = tl.getBoundingClientRect();
          tline.style.transform = `scaleY(${reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height))})`;
        }
      }
    };
    const onTrack = () => {
      if (htrack && !hMode()) setH(htrack.scrollLeft / Math.max(1, htrack.scrollWidth - htrack.clientWidth));
    };
    htrack?.addEventListener('scroll', onTrack, { passive: true });
    off.push(() => htrack?.removeEventListener('scroll', onTrack));
    on(window, 'scroll', onScroll, { passive: true });
    on(window, 'resize', () => {
      lastOn = -1;
      sizeH();
      onScroll();
    });
    sizeH();
    onScroll();
    const late = window.setTimeout(() => {
      sizeH();
      onScroll();
    }, 600);
    on(window, 'load', () => {
      sizeH();
      onScroll();
    });
    off.push(() => window.clearTimeout(late));

    /* ---------- smooth scrolling ---------- */
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      const raf = (t: number) => {
        if (!alive || !lenis) return;
        lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
      const l = lenis;
      off.push(() => l.destroy());
    }
    const anchor = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href') || '';
      const el = id.length > 1 ? (document.querySelector(id) as HTMLElement | null) : null;
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: id === '#home' ? 0 : -70 });
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', anchor);
    off.push(() => document.removeEventListener('click', anchor));

    return () => off.forEach((f) => f());
  }, [roles]);

  return null;
}
