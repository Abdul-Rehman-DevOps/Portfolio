import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CaseToc from '@/components/CaseToc';
import Diagram from '@/components/Diagram';
import Split from '@/components/Split';
import { Arrow } from '@/components/Icons';
import { caseStudies, getCase } from '@/data/caseStudies';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCase(params.slug);
  if (!c) return {};
  return { title: c.title, description: c.tagline, alternates: { canonical: `/work/${c.slug}` } };
}

export default function CasePage({ params }: Props) {
  const c = getCase(params.slug);
  if (!c) notFound();
  const i = caseStudies.indexOf(c);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <article>
      <header className="case-hero wrap">
        <p className="eyebrow">
          Case study {c.index} · {c.company}
        </p>
        <Split as="h1" parts={[c.title]} />
        <p className="tagline" data-rv style={{ ['--d' as string]: 3 }}>
          {c.tagline}
        </p>
        <dl className="case-meta" data-rv style={{ ['--d' as string]: 4 }}>
          <div>
            <dt>Company</dt>
            <dd>{c.company}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{c.period}</dd>
          </div>
          <div>
            <dt>Scope</dt>
            <dd>{c.scope}</dd>
          </div>
        </dl>
        <div className="case-fig spot" data-rv>
          <Diagram kind={c.diagram} />
        </div>
      </header>

      <div className="wrap case-body">
        <CaseToc />
        <div>
          <section id="context" className="case-sec">
            <Split parts={['Context']} />
            <p data-rv>{c.context}</p>
          </section>
          <section id="challenge" className="case-sec">
            <Split parts={['The challenge']} />
            <p data-rv>{c.challenge}</p>
          </section>
          <section id="work" className="case-sec">
            <Split parts={['What I did']} />
            <ol className="steps">
              {c.work.map((w, k) => (
                <li key={w.title} data-rv style={{ ['--d' as string]: k }}>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section id="outcome" className="case-sec">
            <Split parts={['Outcome']} />
            <div className="outs">
              {c.outcomes.map((o, k) => (
                <div key={o.label} className="out spot" data-rv style={{ ['--d' as string]: k }}>
                  <b className="grad">{o.value}</b>
                  <span>{o.label}</span>
                </div>
              ))}
            </div>
          </section>
          <section id="stack" className="case-sec">
            <Split parts={['Stack']} />
            <ul className="chips" data-rv>
              {c.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="wrap">
        <Link href={`/work/${next.slug}`} className="next">
          <p className="eyebrow">Next case study</p>
          <h2>{next.title}</h2>
          <p>
            {next.company} <Arrow style={{ display: 'inline', width: 16, height: 16, verticalAlign: '-2px' }} />
          </p>
        </Link>
      </div>
    </article>
  );
}
