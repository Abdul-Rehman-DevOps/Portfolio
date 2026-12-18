'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Diagram from '@/components/Diagram';
import { Arrow } from '@/components/Icons';
import { caseStudies } from '@/data/caseStudies';

/** Featured case studies. On desktop the section pins and the cards travel sideways with the scroll. */
export default function HorizontalWork() {
  const sec = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!;
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
      gsap.to(t, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar.current) gsap.set(bar.current, { scaleX: s.progress });
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="hw" ref={sec}>
      <div style={{ paddingTop: 'calc(var(--nav-h) + 24px)' }}>
        <div className="hw__track" ref={track}>
          {caseStudies.map((c) => (
            <Link href={`/work/${c.slug}`} className="hw__card spot" key={c.slug}>
              <div className="hw__fig">
                <Diagram kind={c.diagram} />
              </div>
              <div className="hw__body">
                <span className="hw__no">{c.index}</span>
                <div>
                  <span className="hw__co">{c.company}</span>
                  <h3>{c.title}</h3>
                  <p>{c.tagline}</p>
                </div>
                <span className="hw__go" aria-hidden="true">
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
          <div className="hw__end spot">
            <p className="eyebrow">All case studies</p>
            <h3>Context, decisions and outcomes, in detail.</h3>
            <Link href="/work" className="link">
              View all work <Arrow />
            </Link>
          </div>
        </div>
        <div className="hw__progress" aria-hidden="true">
          <div>
            <i ref={bar} />
          </div>
        </div>
      </div>
    </div>
  );
}
