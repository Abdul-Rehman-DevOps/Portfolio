import type { Metadata } from 'next';
import Link from 'next/link';
import Split from '@/components/Split';
import TimelineLine from '@/components/TimelineLine';
import { Arrow, Download } from '@/components/Icons';
import { caseStudies } from '@/data/caseStudies';
import { experienceRoles } from '@/data/experience';
import { career } from '@/lib/career';
import { resume } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Experience',
  description: `${career.years}+ years across ${career.companies} companies: Linux administration, Kubernetes platforms, DevSecOps pipelines and multi-cloud infrastructure.`,
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow">
          Experience · since {new Date(career.since + '-01').toLocaleString('en-GB', { month: 'short', year: 'numeric' })}
        </p>
        <Split as="h1" parts={[`${career.years}+ years, `, { text: `${career.companies} teams,`, className: 'serif' }, ' one direction.']} />
        <p className="phead__lede" data-rv style={{ ['--d' as string]: 3 }}>
          From administering and patching enterprise Linux to running multi-cloud Kubernetes with security built into delivery. Each role added
          scope: more clouds, more services and more responsibility for what happens in production.
        </p>
        <div style={{ marginTop: 34 }} data-rv>
          <a href={resume.href} download={resume.downloadName} className="btn btn--ghost">
            <Download /> Download full resume
          </a>
        </div>
      </header>

      <section className="wrap tl">
        <TimelineLine />
        {experienceRoles.map((r) => {
          const live = r.end === null;
          const cases = caseStudies.filter((c) => c.company.includes(r.company));
          return (
            <div className={`tl__item${live ? ' live' : ''}`} key={r.company} id={r.version.replace('.', '-')}>
              <div className="tl__side">
                <span className="tl__ver">{r.version}</span>
                <span className={`tag${live ? ' tag--live' : ''}`}>
                  {live ? <span className="dot" aria-hidden="true" /> : null}
                  {r.period}
                </span>
                <span className="mono" style={{ color: 'var(--mute)' }}>
                  {r.location}
                </span>
              </div>
              <article className="tl__card spot" data-rv>
                <h2>{r.company}</h2>
                <p className="tl__role">
                  <b>{r.title}</b>
                </p>
                <p className="tl__desc">{r.description}</p>
                {r.highlights.length ? (
                  <ul className="tl__log">
                    {r.highlights.map((h, k) => (
                      <li key={k}>{h}</li>
                    ))}
                  </ul>
                ) : null}
                {cases.length ? (
                  <div className="tl__case" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}>
                    {cases.map((c) => (
                      <Link key={c.slug} href={`/work/${c.slug}`} className="link">
                        Case study: {c.title} <Arrow />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            </div>
          );
        })}
      </section>
    </>
  );
}
