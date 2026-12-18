export default function SectionHead({ no, label, title, intro }: { no: string; label: string; title: React.ReactNode; intro?: string }) {
  return (
    <div className="sec__head">
      <p className="sec__no label">
        {no} / {label}
      </p>
      <div>
        <h2 className="sec__title" data-rv>
          {title}
        </h2>
        {intro ? (
          <p className="sec__intro" data-rv style={{ ['--d' as string]: 1 }}>
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
