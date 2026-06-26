import type { ReactNode } from 'react';

type SectionHeaderProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  className?: string;
};

/**
 * Section title scale: Sora (display) for titles, mono for eyebrow, muted lead.
 */
export default function SectionHeader({ id, eyebrow, title, lead, className = '' }: SectionHeaderProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-red-500 sm:text-xs">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-3xl font-black tracking-tight text-heading text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle text-pretty">{lead}</p>
      )}
    </div>
  );
}
