'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** The vertical line on /experience fills with the gradient as you read down the timeline. */
export default function TimelineLine() {
  const fill = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = fill.current;
    if (!el) return;
    const tl = el.closest('.tl');
    const t = gsap.to(el, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
    });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <span className="tl__line" aria-hidden="true">
      <i ref={fill} />
    </span>
  );
}
