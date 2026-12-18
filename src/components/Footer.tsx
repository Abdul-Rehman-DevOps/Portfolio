import Link from 'next/link';
import Clock from '@/components/Clock';
import CopyEmail from '@/components/CopyEmail';
import Split from '@/components/Split';
import { Arrow } from '@/components/Icons';
import { caseStudies } from '@/data/caseStudies';
import { profile, resume } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__cta">
          <p className="eyebrow" data-rv>
            Get in touch
          </p>
          <Split
            parts={['Let’s make your ', { text: 'infrastructure', className: 'serif grad' }, ' the boring part.']}
          />
          <div className="foot__row" data-rv style={{ ['--d' as string]: 2 }}>
            <span className="mag">
              <Link href="/contact" className="btn btn--primary">
                Start a conversation <Arrow />
              </Link>
            </span>
            <CopyEmail email={profile.email} />
          </div>
        </div>

        <div className="foot__grid">
          <div>
            <h4>Abdul Rehman</h4>
            <p>
              Senior DevOps &amp; DevSecOps Engineer. Building secure, observable cloud platforms from Islamabad, working with teams
              worldwide.
            </p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/experience">Experience</Link></li>
              <li><Link href="/stack">Stack</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Case studies</h4>
            <ul>
              {caseStudies.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <ul>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={profile.medium} target="_blank" rel="noopener noreferrer">Medium</a></li>
              <li><a href={resume.href} download={resume.downloadName}>Resume (PDF)</a></li>
            </ul>
          </div>
        </div>

        <div className="foot__base mono">
          <span>© {new Date().getFullYear()} Abdul Rehman</span>
          <span>
            Islamabad · <Clock />
          </span>
          <span className="kbd-hint">
            Press <kbd>/</kbd> to open the shell
          </span>
        </div>
      </div>
      <div className="foot__giant" aria-hidden="true">
        Abdul Rehman
      </div>
    </footer>
  );
}
