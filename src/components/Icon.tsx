/** Points at a symbol in the cached sprite at /icons.svg. Safe in server and client components. */
export function Icon({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`/icons.svg#${id}`} />
    </svg>
  );
}

/** A UI line glyph, e.g. <Glyph name="arrow" />. */
export const Glyph = ({ name, className }: { name: string; className?: string }) => <Icon id={`g-${name}`} className={className} />;
