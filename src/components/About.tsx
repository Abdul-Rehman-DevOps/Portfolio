import { profile } from '@/lib/site';

export default function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-t">
      <div className="wrap about">
        <p className="sec__no label">01 / About</p>
        <div>
          <h2 id="about-t" className="about__text" data-rv>
            I started in a server room, patching <strong>RHEL</strong> and wiring RAID. Today I run{' '}
            <mark>multi-cloud Kubernetes</mark> for AI, SaaS and Web3 products, where every change ships through Git and
            every build has to <mark>pass a security gate</mark> before it reaches production.
          </h2>
          <div className="about__facts">
            <div className="fact" data-rv>
              <p className="label">Clouds</p>
              <ul>
                {profile.cloudPlatforms.map((c) => (
                  <li key={c} className="chip">{c}</li>
                ))}
              </ul>
            </div>
            <div className="fact" data-rv style={{ ['--d' as string]: 1 }}>
              <p className="label">Kubernetes</p>
              <ul>
                {profile.kubernetesFocus.map((c) => (
                  <li key={c} className="chip">{c}</li>
                ))}
              </ul>
            </div>
            <div className="fact" data-rv style={{ ['--d' as string]: 2 }}>
              <p className="label">Security</p>
              <ul>
                {profile.securityFocus.map((c) => (
                  <li key={c} className="chip">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
