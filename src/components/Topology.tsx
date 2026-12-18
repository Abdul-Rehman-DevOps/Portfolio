'use client';

import { useEffect, useRef } from 'react';

/**
 * Live delivery topology for the hero: a commit travels through CI, security gates and GitOps
 * out to clusters on several clouds. Canvas 2D, DPR-aware, pauses off-screen and in hidden tabs,
 * reacts to the pointer, static frame for reduced motion.
 */
type N = { id: string; label: string; x: number; y: number; kind?: 'src' | 'gate' | 'cloud' | 'ops' };

const NODES: N[] = [
  { id: 'git', label: 'git push', x: 0.08, y: 0.5, kind: 'src' },
  { id: 'ci', label: 'CI', x: 0.25, y: 0.5 },
  { id: 'sast', label: 'SAST', x: 0.41, y: 0.2, kind: 'gate' },
  { id: 'sca', label: 'SCA', x: 0.41, y: 0.4, kind: 'gate' },
  { id: 'img', label: 'image scan', x: 0.41, y: 0.6, kind: 'gate' },
  { id: 'sec', label: 'secrets', x: 0.41, y: 0.8, kind: 'gate' },
  { id: 'reg', label: 'registry', x: 0.58, y: 0.5 },
  { id: 'argo', label: 'GitOps', x: 0.73, y: 0.5 },
  { id: 'aws', label: 'AWS', x: 0.9, y: 0.08, kind: 'cloud' },
  { id: 'az', label: 'Azure', x: 0.9, y: 0.248, kind: 'cloud' },
  { id: 'gcp', label: 'GCP', x: 0.9, y: 0.416, kind: 'cloud' },
  { id: 'do', label: 'DigitalOcean', x: 0.9, y: 0.584, kind: 'cloud' },
  { id: 'hz', label: 'Hetzner', x: 0.9, y: 0.752, kind: 'cloud' },
  { id: 'prem', label: 'on-prem', x: 0.9, y: 0.92, kind: 'cloud' },
];
const EDGES: [string, string][] = [
  ['git', 'ci'],
  ['ci', 'sast'],
  ['ci', 'sca'],
  ['ci', 'img'],
  ['ci', 'sec'],
  ['sast', 'reg'],
  ['sca', 'reg'],
  ['img', 'reg'],
  ['sec', 'reg'],
  ['reg', 'argo'],
  ['argo', 'aws'],
  ['argo', 'az'],
  ['argo', 'gcp'],
  ['argo', 'do'],
  ['argo', 'hz'],
  ['argo', 'prem'],
];
const next = (id: string) => EDGES.filter((e) => e[0] === id).map((e) => e[1]);

type Packet = { path: string[]; seg: number; t: number; speed: number };

export default function Topology() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(document.documentElement);
    const C = {
      line: css.getPropertyValue('--line-2').trim() || '#263040',
      text: css.getPropertyValue('--text-2').trim() || '#aab2c0',
      mute: css.getPropertyValue('--mute').trim() || '#737d8f',
      blue: '#6b93ff',
      teal: '#3ddbc4',
      card: '#0f141d',
    };
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -999, y: -999 };
    const glow: Record<string, number> = {};
    const packets: Packet[] = [];
    let raf = 0;
    let visible = true;
    let lastSpawn = 0;

    const pos = (n: N) => ({ x: 24 + n.x * (w - 48), y: 18 + n.y * (h - 36) });
    const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

    const resize = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      // walk a random route from the commit to one cloud
      const path = ['git'];
      while (next(path[path.length - 1]).length) {
        const opts = next(path[path.length - 1]);
        path.push(opts[Math.floor(Math.random() * opts.length)]);
      }
      packets.push({ path, seg: 0, t: 0, speed: 0.9 + Math.random() * 0.6 });
    };

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      // dotted grid
      ctx.fillStyle = C.line;
      for (let x = 12; x < w; x += 22) for (let y = 12; y < h; y += 22) ctx.fillRect(x, y, 1, 1);

      // edges
      ctx.lineWidth = 1;
      EDGES.forEach(([a, b]) => {
        const p = pos(byId[a]);
        const q = pos(byId[b]);
        const mx = (p.x + q.x) / 2;
        ctx.strokeStyle = C.line;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.bezierCurveTo(mx, p.y, mx, q.y, q.x, q.y);
        ctx.stroke();
      });

      // packets
      if (!reduced) {
        if (now - lastSpawn > 520) {
          spawn();
          lastSpawn = now;
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const k = packets[i];
          k.t += (dt / 1000) * k.speed * 1.6;
          if (k.t >= 1) {
            k.t = 0;
            k.seg++;
            glow[k.path[k.seg]] = 1;
            if (k.seg >= k.path.length - 1) {
              packets.splice(i, 1);
              continue;
            }
          }
          const p = pos(byId[k.path[k.seg]]);
          const q = pos(byId[k.path[k.seg + 1]]);
          const mx = (p.x + q.x) / 2;
          const t = k.t;
          const u = 1 - t;
          // cubic bezier point matching the drawn edge
          const x = u * u * u * p.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * q.x;
          const y = u * u * u * p.y + 3 * u * u * t * p.y + 3 * u * t * t * q.y + t * t * t * q.y;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
          g.addColorStop(0, 'rgba(61,219,196,0.9)');
          g.addColorStop(1, 'rgba(61,219,196,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e9fffb';
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // nodes
      ctx.font = '500 11px ' + (css.getPropertyValue('--f-mono').trim() || 'monospace');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      NODES.forEach((n) => {
        const p = pos(n);
        const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        const near = Math.max(0, 1 - d / 120);
        const gl = Math.max(glow[n.id] || 0, near * 0.8);
        if (glow[n.id]) glow[n.id] = Math.max(0, glow[n.id] - dt / 700);
        const label = n.label;
        const tw = ctx.measureText(label).width + 20;
        const bw = Math.max(tw, n.kind === 'cloud' ? 58 : 44);
        const bh = 26;
        const accent = n.kind === 'gate' ? C.blue : C.teal;
        if (gl > 0.02) {
          ctx.shadowColor = accent;
          ctx.shadowBlur = 18 * gl;
        }
        ctx.fillStyle = C.card;
        ctx.strokeStyle = gl > 0.05 ? accent : C.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(p.x - bw / 2, p.y - bh / 2, bw, bh, 7);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = gl > 0.3 ? '#ffffff' : n.kind === 'src' ? C.teal : C.text;
        ctx.fillText(label, p.x, p.y + 0.5);
        if (n.kind === 'cloud') {
          ctx.fillStyle = '#3ddb8a';
          ctx.beginPath();
          ctx.arc(p.x + bw / 2 - 7, p.y - bh / 2 + 7, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    let prev = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(64, now - prev);
      prev = now;
      if (visible && !document.hidden) draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduced) {
      draw(0, 0);
    } else {
      for (let i = 0; i < 6; i++) {
        spawn();
        packets[packets.length - 1].seg = Math.floor(Math.random() * 3);
        packets[packets.length - 1].t = Math.random();
      }
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0, 0);
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Animated diagram: a code change passes CI and four security gates, then GitOps deploys it to AWS, Azure, GCP, DigitalOcean, Hetzner and on-premises clusters"
    />
  );
}
