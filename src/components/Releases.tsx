import SectionHead from '@/components/SectionHead';
import { experienceRoles } from '@/data/experience';

export default function Releases() {
  return (
    <section className="sec" id="releases" aria-labelledby="releases-t">
      <div className="wrap">
        <SectionHead
          no="02"
          label="Experience"
          title={
            <span id="releases-t">
              Release <em>history.</em>
            </span>
          }
          intro="Every role as a release: what shipped, what it ran on, and what changed. Newest first."
        />
        <ol className="rel">
          {experienceRoles.map((r, i) => {
            const live = r.end === null;
            return (
              <li className="rel__item" key={r.company} data-rv>
                <div className="rel__meta">
                  <span className={`tag${live ? ' tag--live' : ''}`}>
                    {live ? <span className="dot" aria-hidden="true" /> : null}
                    {r.version}
                    {live ? ' · current' : ''}
                  </span>
                  <span className="mono" style={{ color: 'var(--mute)' }}>
                    {r.period}
                  </span>
                </div>
                <div>
                  <h3 className="rel__co">{r.company}</h3>
                  <p className="rel__role">
                    <b>{r.title}</b>
                    <span>{r.location}</span>
                  </p>
                  <p className="rel__desc">{r.description}</p>
                  {r.highlights.length ? (
                    <details open={i < 2}>
                      <summary className="mono">Changelog · {r.highlights.length} entries</summary>
                      <ul className="rel__log">
                        {r.highlights.map((h, k) => (
                          <li key={k} data-k={String(k + 1).padStart(2, '0')}>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
