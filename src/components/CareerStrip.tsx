'use client';

import { useMemo, useState } from 'react';
import { experienceRoles } from '@/data/experience';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toIndex = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

/** One bar per month in production since the first role, coloured by employer. Grows by itself each month. */
export default function CareerStrip() {
  const roles = useMemo(() => [...experienceRoles].reverse(), []); // oldest first
  const [hover, setHover] = useState<number | null>(null);
  const [era, setEra] = useState<string | null>(null);

  const months = useMemo(() => {
    const now = new Date();
    const end = now.getFullYear() * 12 + now.getMonth();
    const start = toIndex(roles[0].start);
    const out: { label: string; company: string; era: number; now: boolean }[] = [];
    for (let i = start; i <= end; i++) {
      // a month belongs to the newest role that had started by then
      let idx = 0;
      roles.forEach((r, k) => {
        if (toIndex(r.start) <= i) idx = k;
      });
      out.push({ label: `${MONTHS[i % 12]} ${Math.floor(i / 12)}`, company: roles[idx].company, era: idx + 1, now: i === end });
    }
    return out;
  }, [roles]);

  const total = months.length;
  const years = Math.floor(total / 12);
  const tip = hover !== null ? months[hover] : null;

  return (
    <div className="strip" aria-label={`${total} months in production since ${months[0].label}`}>
      <div className="strip__head">
        <strong>{total} months in production</strong>
        <span className="label">
          {years}+ years · one bar per month · since {months[0].label}
        </span>
      </div>
      <div className="strip__bars" onMouseLeave={() => setHover(null)} aria-hidden="true">
        {months.map((m, i) => (
          <span
            key={i}
            className={`strip__bar${m.now ? ' is-now' : ''}${era === m.company ? ' is-era' : ''}`}
            style={{ ['--c' as string]: `var(--era-${m.era})`, ['--i' as string]: i }}
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </div>
      <p className="strip__tip mono" aria-live="off">
        {tip ? `${tip.label}  ·  ${tip.company}${tip.now ? '  ·  now' : ''}` : 'Hover the bars, or pick a company below.'}
      </p>
      <div className="strip__legend">
        {roles.map((r, k) => (
          <button
            key={r.company}
            type="button"
            className="mono"
            style={{ ['--c' as string]: `var(--era-${k + 1})` }}
            onMouseEnter={() => setEra(r.company)}
            onMouseLeave={() => setEra(null)}
            onFocus={() => setEra(r.company)}
            onBlur={() => setEra(null)}
          >
            <i aria-hidden="true" />
            {r.company}
          </button>
        ))}
      </div>
    </div>
  );
}
