'use client';

import { useEffect, useRef, useState } from 'react';

const TRAIL = 18;

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const pointsRef = useRef(Array.from({ length: TRAIL }, () => ({ x: -200, y: -200 })));
  const targetRef = useRef({ x: -200, y: -200 });
  const layerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(!touch && !reduce);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const animate = () => {
      const points = pointsRef.current;
      const target = targetRef.current;

      points[0].x += (target.x - points[0].x) * 0.38;
      points[0].y += (target.y - points[0].y) * 0.38;

      for (let i = 1; i < TRAIL; i++) {
        const ease = 0.28 - i * 0.008;
        points[i].x += (points[i - 1].x - points[i].x) * Math.max(0.12, ease);
        points[i].y += (points[i - 1].y - points[i].y) * Math.max(0.12, ease);
      }

      const layer = layerRef.current;
      if (layer) {
        const nodes = layer.children;
        for (let i = 0; i < TRAIL; i++) {
          const el = nodes[i] as HTMLElement | undefined;
          if (!el) continue;
          el.style.transform = `translate3d(${points[i].x}px, ${points[i].y}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={layerRef}
      className={`pointer-events-none fixed inset-0 z-[9999] mix-blend-screen transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden
    >
      {Array.from({ length: TRAIL }, (_, i) => {
        const t = i / (TRAIL - 1);
        const isCore = i === 0;
        const size = isCore ? 28 : Math.max(6, 22 - i * 1.05);
        const opacity = isCore ? 0.95 : Math.max(0.08, 0.55 - t * 0.5);

        return (
          <div
            key={i}
            className="absolute left-0 top-0 will-change-transform"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
              borderRadius: '9999px',
              opacity,
              background: isCore
                ? 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(248,113,113,0.85) 28%, rgba(220,38,38,0.35) 58%, transparent 72%)'
                : 'radial-gradient(circle, rgba(252,165,165,0.75) 0%, rgba(220,38,38,0.35) 42%, transparent 70%)',
              filter: isCore ? 'blur(0.2px)' : `blur(${1.2 + t * 3.5}px)`,
              boxShadow: isCore
                ? '0 0 18px 6px rgba(239,68,68,0.45), 0 0 40px 14px rgba(220,38,38,0.22)'
                : '0 0 12px 2px rgba(220,38,38,0.18)',
            }}
          />
        );
      })}
    </div>
  );
}
