'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Diagram from '@/components/Diagram';
import { Arrow } from '@/components/Icons';
import { caseStudies } from '@/data/caseStudies';

/** Case study index. On desktop a preview of each system follows the cursor over its row. */
export default function WorkList() {
  const prev = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      cur.current.x += (target.current.x - cur.current.x) * 0.14;
      cur.current.y += (target.current.y - cur.current.y) * 0.14;
      prev.current?.style.setProperty('--x', `${cur.current.x}px`);
      prev.current?.style.setProperty('--y', `${cur.current.y}px`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    target.current = { x: e.clientX + 28, y: e.clientY - 125 };
  };

  return (
    <>
      <ol className="wlist" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {caseStudies.map((c, i) => (
          <li key={c.slug} data-rv style={{ ['--d' as string]: i }}>
            <Link href={`/work/${c.slug}`} className="wrow" onPointerEnter={() => setActive(i)}>
              <span className="no">{c.index}</span>
              <h2>{c.title}</h2>
              <span className="co">{c.company}</span>
              <span className="yr mono">{c.period}</span>
              <span className="go" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className={`wprev${active !== null ? ' on' : ''}`} ref={prev} aria-hidden="true">
        {active !== null ? <Diagram kind={caseStudies[active].diagram} /> : null}
      </div>
    </>
  );
}
