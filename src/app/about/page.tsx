import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Split from '@/components/Split';
import { Arrow } from '@/components/Icons';
import { career } from '@/lib/career';
import { profile } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Abdul Rehman: background, principles and how he works as a Senior DevOps & DevSecOps Engineer.',
  alternates: { canonical: '/about' },
};

const PRINCIPLES = [
  { t: 'Everything in Git', b: 'Infrastructure, configuration and releases live in version control. If it is not in a repository, it is not production.' },
  { t: 'Security as a gate', b: 'Scanners run on every change and a critical finding stops the build. Fixing early is cheaper than fixing live.' },
  { t: 'Measure, then change', b: 'Scaling, cost and capacity decisions start from metrics, and get checked again after the change.' },
  { t: 'Fix the cause', b: 'Every incident ends with a root cause, a permanent fix and a runbook, so the same alert does not fire twice.' },
];

export default function AboutPage() {
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow">About</p>
        <Split as="h1" parts={['Calm platforms, ', { text: 'built on purpose.', className: 'serif grad' }]} />
      </header>

      <section className="wrap about">
        <figure className="portrait" data-rv>
          <Image src="/profile.png" alt="Portrait of Abdul Rehman" width={400} height={400} sizes="(max-width: 960px) 420px, 40vw" priority />
          <figcaption className="mono">
            <span>Abdul Rehman</span>
            <span>Islamabad, UTC+5</span>
          </figcaption>
        </figure>

        <div className="story">
          <p className="lead" data-rv>
            I am a Senior DevOps &amp; DevSecOps Engineer. I make cloud platforms secure, repeatable and calm to operate, so the people
            building the product can focus on the product.
          </p>
          <p data-rv>
            I started in 2022 as a <strong>Linux System Administrator</strong> at Onyx Tech in Lahore, running RHEL servers, storage, DNS,
            NFS and firewall policy. That foundation still shapes how I work: understand the system underneath before automating it.
          </p>
          <p data-rv>
            At <strong>Forbmax</strong> I moved into DevOps and DevSecOps, running Kubernetes across the cloud and an on-premises data
            center for a media-streaming platform. At <strong>IKONIC</strong> I ran production on AWS, Google Cloud and DigitalOcean,
            including GPU workloads for AI products. At <strong>Funavry Technologies</strong> I architected and ran multi-cloud Kubernetes
            on EKS, AKS and GKE, built security gates into CI/CD and led incident response.
            {career.current ? (
              <>
                {' '}
                Today I work at <strong>{career.current.company}</strong> as a {career.current.title}.
              </>
            ) : null}
          </p>
          <p data-rv>
            Across all of it the approach is the same: infrastructure as code, GitOps delivery, security that runs on every change, and
            root-cause fixes instead of workarounds.
          </p>

          <dl className="facts" data-rv>
            <div>
              <dt>Based in</dt>
              <dd>Islamabad, Pakistan · working with teams worldwide</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Platform engineering, DevSecOps, reliability and cost</dd>
            </div>
            <div>
              <dt>Clouds</dt>
              <dd>{profile.cloudPlatforms.join(', ')}, on-premises</dd>
            </div>
            <div>
              <dt>Kubernetes</dt>
              <dd>{profile.kubernetesFocus.join(', ')}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Python, Bash, Go, Groovy, PowerShell, HCL, YAML, SQL</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec__head">
          <div>
            <p className="eyebrow" data-rv>
              Principles
            </p>
            <Split parts={['How I ', { text: 'work.', className: 'serif' }]} className="sec__title" />
          </div>
          <Link href="/work" className="link" data-rv>
            See them applied <Arrow />
          </Link>
        </div>
        <ul className="prin">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="spot" data-rv style={{ ['--d' as string]: i }}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.t}</h3>
              <p>{p.b}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
