import Link from 'next/link';
import Image from 'next/image';
import CareerStrip from '@/components/CareerStrip';
import Clock from '@/components/Clock';
import HeroShell from '@/components/HeroActions';
import { Arrow, Download } from '@/components/Icons';
import { experienceRoles } from '@/data/experience';
import { metrics, profile, resume } from '@/lib/site';

export default function Hero() {
  const current = experienceRoles.find((r) => r.end === null);
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap">
        <div className="hero__bar mono">
          <span className="status">
            <span className="dot" aria-hidden="true" />
            All systems operational
          </span>
          <span className="sep" />
          <span className="hide-sm">Islamabad, Pakistan</span>
          <Clock />
        </div>

        <div className="hero__grid">
          <div>
            <h1 className="hero__name" id="hero-name">
              <span>Abdul</span>
              <span className="dim">
                Rehman<i aria-hidden="true">.</i>
              </span>
            </h1>
            <p className="hero__role">
              Senior DevOps <em>&amp;</em> DevSecOps Engineer
            </p>
            <p className="hero__lede">
              I build and run production platforms on AWS, Azure and Google Cloud, with Kubernetes, Terraform and GitOps,
              and security checks wired into every pipeline. Releases stay boring. Incidents stay short.
            </p>
            <div className="hero__ctas">
              <Link href="/contact" className="btn btn--solid">
                Get in touch <Arrow />
              </Link>
              <a href={resume.href} download={resume.downloadName} className="btn btn--ghost">
                <Download /> Resume (PDF)
              </a>
              <HeroShell />
            </div>
          </div>

          <aside className="badge" aria-label="Profile card">
            <div className="badge__photo">
              <Image src="/profile.png" alt="Portrait of Abdul Rehman" width={400} height={400} priority sizes="(max-width: 860px) 320px, 340px" />
            </div>
            <div className="badge__head mono">
              <span>ID · AR-0422</span>
              <span className="tag tag--live">
                <span className="dot" aria-hidden="true" /> active
              </span>
            </div>
            <dl className="badge__kv mono">
              <dt>role</dt>
              <dd>Sr. DevOps &amp; DevSecOps</dd>
              {current ? (
                <>
                  <dt>now</dt>
                  <dd>{current.company}</dd>
                </>
              ) : null}
              <dt>experience</dt>
              <dd>{profile.experienceYears}</dd>
              <dt>clouds</dt>
              <dd>AWS · Azure · GCP</dd>
            </dl>
          </aside>
        </div>

        <CareerStrip />

        <div className="metrics">
          {metrics.map((m, i) => (
            <div className="metric" key={m.label} data-rv style={{ ['--d' as string]: i }}>
              <div className="metric__v">
                {m.value}
                <small>{m.unit}</small>
              </div>
              <p className="metric__l">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
