import { Fragment } from 'react';
import { iconRef } from '@/data/portfolio';
import { Icon } from '@/components/Icon';

/** A tool with its logo; hover tints it in the brand colour. */
export function Chip({ name, area, i = 0, hidden }: { name: string; area?: string; i?: number; hidden?: boolean }) {
  const ref = iconRef(name, area);
  return (
    <span className="chip" style={{ ['--b' as string]: ref.color, ['--c' as string]: i }} aria-hidden={hidden || undefined}>
      <Icon id={ref.id} />
      {name}
    </span>
  );
}

/** A tool icon tinted in its brand colour (used in the portrait orbit). */
export function ToolIcon({ name, area }: { name: string; area?: string }) {
  const ref = iconRef(name, area);
  return <Icon id={ref.id} style={{ color: ref.color }} />;
}

/** Heading whose words rise in when revealed. The accessible name is the plain sentence. */
export function Words({ text, as: Tag = 'h2', className = 'h2' }: { text: string; as?: 'h1' | 'h2'; className?: string }) {
  const words = text.split(' ');
  return (
    <Tag className={`${className} words`} data-words aria-label={text}>
      {words.map((w, j) => (
        <Fragment key={j}>
          <span className="w" aria-hidden="true">
            <span style={{ ['--j' as string]: j }}>{w}</span>
          </span>
          {j < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
