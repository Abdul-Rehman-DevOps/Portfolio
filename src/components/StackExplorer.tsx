'use client';

import { useMemo, useState } from 'react';
import { Search } from '@/components/Icons';
import { skillGroups } from '@/data/skills';

function Hl({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/** Searchable, filterable toolbox. */
export default function StackExplorer() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string | null>(null);
  const query = q.trim();

  const groups = useMemo(
    () =>
      skillGroups
        .filter((g) => !cat || g.title === cat)
        .map((g) => ({
          ...g,
          items: query ? g.items.filter((it) => it.toLowerCase().includes(query.toLowerCase())) : g.items,
        }))
        .filter((g) => g.items.length),
    [cat, query],
  );
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="sx__bar">
        <label className="sx__search">
          <Search />
          <span className="hp">Search tools</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a tool, e.g. Terraform, Istio, Trivy" type="search" />
        </label>
        <span className="sx__count mono" aria-live="polite">
          {count} {count === 1 ? 'tool' : 'tools'}
        </span>
      </div>
      <div className="sx__cats" role="group" aria-label="Filter by category">
        <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)}>
          All
        </button>
        {skillGroups.map((g) => (
          <button key={g.title} type="button" aria-pressed={cat === g.title} onClick={() => setCat(cat === g.title ? null : g.title)}>
            {g.title}
          </button>
        ))}
      </div>
      {groups.length ? (
        <div className="sx__grid">
          {groups.map((g) => (
            <section key={g.title} className="sx__group spot">
              <header>
                <h2>{g.title}</h2>
                <span className="mono" style={{ color: 'var(--mute)' }}>
                  {String(g.items.length).padStart(2, '0')}
                </span>
              </header>
              <p>{g.summary}</p>
              <ul className="sx__items">
                {g.items.map((it, i) => (
                  <li key={it + query} className="chip" style={{ ['--i' as string]: i }}>
                    <Hl text={it} q={query} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className="sx__empty">Nothing matches “{q}”. Try a broader term, or ask me directly: the list is not exhaustive.</p>
      )}
    </div>
  );
}
