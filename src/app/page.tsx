import Link from 'next/link';
import Counter from '@/components/Counter';
import HorizontalWork from '@/components/HorizontalWork';
import Split from '@/components/Split';
import Topology from '@/components/Topology';
import { Arrow, Download, Layers, Pulse, Shield } from '@/components/Icons';
import { experienceRoles } from '@/data/experience';
import { skillGroups } from '@/data/skills';
import { career } from '@/lib/career';
import { resume, results } from '@/lib/site';

const CAPS = [
  {
    icon: <Layers />,
    title: 'Platform engineering',
    body: 'Kubernetes platforms on managed and self-hosted clusters, provisioned with Terraform and released through GitOps, so every environment is reproducible from Git.',
    points: ['EKS, AKS, GKE and on-premises clusters', 'Terraform, Ansible and CloudFormation', 'ArgoCD and FluxCD with drift detection'],
  },
  {
    icon: <Shield />,
    title: 'DevSecOps',
    body: 'Security that runs on every change instead of once a quarter: scanning, secrets detection and policy gates wired into CI/CD, plus least-privilege access at runtime.',
    points: ['SAST, DAST, SCA and image scanning', 'Secrets detection and IaC scanning', 'IAM, RBAC, network policies and mTLS'],
  },
  {
    icon: <Pulse />,
    title: 'Reliability and cost',
    body: 'Observability, autoscaling and incident response that keep production predictable, and capacity that follows real demand rather than peak guesses.',
    points: ['Prometheus, Grafana, ELK and CloudWatch', 'KEDA, Karpenter, HPA and Spot capacity', 'Root-cause analysis and runbooks'],
  },
];

const MARQUEE = ['Kubernetes', 'Terraform', 'AWS', 'Azure', 'Google Cloud', 'ArgoCD', 'GitHub Actions', 'Istio', 'Prometheus', 'Trivy', 'Helm', 'Karpenter', 'Jenkins', 'Ansible', 'Grafana', 'DigitalOcean'];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="eyebrow">Senior DevOps &amp; DevSecOps Engineer · Islamabad</p>
            <Split
              as="h1"
              parts={['I build cloud platforms that ', { text: 'ship fast', className: 'serif grad' }, ' and ', { text: 'stay secure.', className: 'serif' }]}
              delay={150}
            />
            <p className="hero__lede" data-rv style={{ ['--d' as string]: 4 }}>
              {career.years}+ years building, securing and running production infrastructure for {career.companies} companies, on{' '}
              {career.cloudNames} as well as on-premises data centers. Infrastructure as code, GitOps delivery and security checks in
              every pipeline, so teams release with confidence.
            </p>
            <div className="hero__ctas" data-rv style={{ ['--d' as string]: 5 }}>
              <span className="mag">
                <Link href="/work" className="btn btn--primary">
                  View selected work <Arrow />
                </Link>
              </span>
              <a href={resume.href} download={resume.downloadName} className="btn btn--ghost">
                <Download /> Download resume
              </a>
            </div>
          </div>
          <div className="console" data-rv style={{ ['--d' as string]: 3 }}>
            <div className="console__bar mono">
              <i />
              <i />
              <i />
              <span>delivery · live</span>
              <span>
                <span className="dot" aria-hidden="true" /> healthy
              </span>
            </div>
            <Topology />
            <div className="console__foot mono">
              <div>
                <b>{career.years}+ yrs</b>production
              </div>
              <div>
                <b>{career.clouds} clouds</b>+ on-prem
              </div>
              <div>
                <b>{career.companies} teams</b>shipped with
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-cue mono" aria-hidden="true">
          scroll
          <i />
        </div>
      </section>

      <div className="marquee" aria-label="Core tools">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} aria-hidden={i >= MARQUEE.length}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow" data-rv>
                What I do
              </p>
              <Split parts={['Three disciplines, ', { text: 'one platform.', className: 'serif' }]} className="sec__title" />
            </div>
            <p className="sec__lede" data-rv>
              The work sits where infrastructure, security and operations meet. I own it end to end, from the first Terraform module to
              the incident review.
            </p>
          </div>
          <div className="caps">
            {CAPS.map((c, i) => (
              <article key={c.title} className="cap spot" data-rv style={{ ['--d' as string]: i }}>
                <span className="cap__icon">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow" data-rv>
                Career at a glance
              </p>
              <Split parts={['Breadth that comes from ', { text: 'real production.', className: 'serif' }]} className="sec__title" />
            </div>
          </div>
          <div className="nums">
            <div className="num" data-rv>
              <div className="num__v">
                <Counter to={career.years} suffix="+" />
              </div>
              <h3>Years in production</h3>
              <p>From Linux systems administration in 2022 to senior platform and security engineering.</p>
            </div>
            <div className="num" data-rv style={{ ['--d' as string]: 1 }}>
              <div className="num__v">
                <Counter to={career.companies} />
              </div>
              <h3>Companies</h3>
              <p>Enterprise IT, media streaming, AI, SaaS and Web3, each with its own scale and constraints.</p>
            </div>
            <div className="num" data-rv style={{ ['--d' as string]: 2 }}>
              <div className="num__v">
                <Counter to={career.clouds} suffix="+" />
              </div>
              <h3>Cloud platforms</h3>
              <p>{career.cloudNames}, plus on-premises data centers.</p>
            </div>
            <div className="num" data-rv style={{ ['--d' as string]: 3 }}>
              <div className="num__v">
                <Counter to={career.tools} suffix="+" />
              </div>
              <h3>Tools used in production</h3>
              <p>Across {skillGroups.length} areas, from IaC and CI/CD to observability and security.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head" style={{ marginBottom: 0 }}>
            <div>
              <p className="eyebrow" data-rv>
                Selected work
              </p>
              <Split parts={['Systems I have built ', { text: 'and run.', className: 'serif' }]} className="sec__title" />
            </div>
            <p className="sec__lede" data-rv>
              A selection from many applications and platforms across {career.companies} companies, each written up as a short case study.
            </p>
          </div>
        </div>
        <HorizontalWork />
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow" data-rv>
                Selected results
              </p>
              <Split parts={['Measured, then ', { text: 'improved.', className: 'serif' }]} className="sec__title" />
            </div>
            <p className="sec__lede" data-rv>
              A few outcomes from the resume. Each one is shown with where it happened.
            </p>
          </div>
          <div className="results">
            {results.map((r, i) => (
              <article key={r.label} className="result spot" data-rv style={{ ['--d' as string]: i }}>
                <b className="grad">{r.value}</b>
                <h3>{r.label}</h3>
                <p>{r.detail}</p>
                <span className="where">{r.where}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow" data-rv>
                Experience
              </p>
              <Split parts={['Every role, ', { text: 'one direction.', className: 'serif' }]} className="sec__title" />
            </div>
            <Link href="/experience" className="link" data-rv>
              Full experience <Arrow />
            </Link>
          </div>
          <ol className="xp-list">
            {experienceRoles.map((r, i) => (
              <li key={r.company} data-rv style={{ ['--d' as string]: i }}>
                <Link href={`/experience#${r.version.replace('.', '-')}`} className="xp-row">
                  <span className={`tag ver${r.end === null ? ' tag--live' : ''}`}>{r.end === null ? 'Now' : r.version}</span>
                  <h3>{r.company}</h3>
                  <span className="role">{r.title}</span>
                  <span className="yr mono">{r.period}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
