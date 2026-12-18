'use client';

import { useId, useState } from 'react';
import SectionHead from '@/components/SectionHead';
import { skillGroups } from '@/data/skills';

export default function Stack() {
  const [active, setActive] = useState(0);
  const id = useId();
  const g = skillGroups[active];
  const total = skillGroups.reduce((n, x) => n + x.items.length, 0);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + skillGroups.length) % skillGroups.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <section className="sec" id="stack" aria-labelledby="stack-t">
      <div className="wrap">
        <SectionHead
          no="04"
          label="Stack"
          title={
            <span id="stack-t">
              The stack, <em>{total} tools deep.</em>
            </span>
          }
          intro="Grouped the way a platform is built: security first, then the clouds, the clusters, delivery and visibility."
        />
        <div className="stack" data-rv>
          <div className="stack__select">
            <label className="label" htmlFor={`${id}-sel`}>
              Category
            </label>
            <select id={`${id}-sel`} value={active} onChange={(e) => setActive(Number(e.target.value))}>
              {skillGroups.map((x, i) => (
                <option key={x.title} value={i}>
                  {x.title} ({x.items.length})
                </option>
              ))}
            </select>
          </div>
          <div className="stack__tabs" role="tablist" aria-orientation="vertical" aria-label="Skill categories" onKeyDown={onKey}>
            {skillGroups.map((x, i) => (
              <button
                key={x.title}
                id={`${id}-tab-${i}`}
                type="button"
                role="tab"
                className="stack__tab"
                aria-selected={i === active}
                aria-controls={`${id}-panel`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                <span>{x.title}</span>
                <span className="mono">{String(x.items.length).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <div className="stack__panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
            <h3>{g.title}</h3>
            <p>{g.summary}</p>
            <ul className="stack__list" key={active}>
              {g.items.map((it, i) => (
                <li key={it} style={{ ['--i' as string]: i }}>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
