import { Fragment } from 'react';

type Part = string | { text: string; className?: string };

/**
 * Headline that rises word by word when it enters the view (Motion adds .in).
 * Plain text stays in the DOM for readers and search; the spans are presentational.
 */
export default function Split({
  as: Tag = 'h2',
  parts,
  className = '',
  delay = 0,
  id,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  parts: Part[];
  className?: string;
  delay?: number;
  id?: string;
}) {
  let i = 0;
  const label = parts.map((p) => (typeof p === 'string' ? p : p.text)).join('').replace(/\s+/g, ' ').trim();
  return (
    <Tag id={id} className={`split ${className}`} aria-label={label} style={{ ['--base' as string]: `${delay}ms` }}>
      {parts.map((p, k) => {
        const text = typeof p === 'string' ? p : p.text;
        const cls = typeof p === 'string' ? undefined : p.className;
        const words = text.split(/(\s+)/);
        return (
          <Fragment key={k}>
            {words.map((w, j) =>
              /^\s+$/.test(w) ? (
                ' '
              ) : w ? (
                <span className="w" key={j} aria-hidden="true">
                  <span className={cls} style={{ ['--i' as string]: i++ }}>
                    {w}
                  </span>
                </span>
              ) : null,
            )}
          </Fragment>
        );
      })}
    </Tag>
  );
}
