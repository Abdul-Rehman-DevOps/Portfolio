import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import Interactions from '@/components/Interactions';
import Terminal from '@/components/Terminal';
import { Glyph, Icon } from '@/components/Icon';
import { Chip, ToolIcon, Words } from '@/components/ui';
import { experienceRoles, yearsInProduction } from '@/data/experience';
import { AREA_ICON, BELT, DOES, DOMAINS, LOGO, ORBIT, ORBIT_INNER, PRINCIPLES, ROLES, STAGES, WORK, iconRef, totalTools } from '@/data/portfolio';
import { skillGroups } from '@/data/skills';
import { profile, resume } from '@/lib/site';

const NAV = [
  ['#home', 'Home'],
  ['#about', 'About'],
  ['#process', 'Process'],
  ['#experience', 'Experience'],
  ['#stack', 'Stack'],
  ['#work', 'Work'],
  ['#contact', 'Contact'],
];
const pad = (n: number) => String(n).padStart(2, '0');
const companies = experienceRoles.length;
const toolsRounded = Math.floor(totalTools / 10) * 10;

export default function Home() {
  const beltA = BELT.slice(0, Math.ceil(BELT.length / 2));
  const beltB = BELT.slice(Math.ceil(BELT.length / 2));
  return (
    <>
      <div className="progress" aria-hidden="true">
        <i id="prog" />
      </div>
      <div className="cur-dot" aria-hidden="true" />
      <div className="cur-ring" aria-hidden="true" />

      <header className="nav gut">
        <div className="wrap">
          <a className="brand" href="#home" aria-label="Abdul Rehman, back to top">
            <i>AR</i>Abdul Rehman
          </a>
          <nav className="links" aria-label="Sections" id="links">
            <span className="ind" aria-hidden="true" />
            {NAV.map(([h, l]) => (
              <a key={h} href={h}>
                {l}
              </a>
            ))}
          </nav>
          <div className="nav__end">
            <a className="btn btn--red" href="#contact">
              Let’s talk
            </a>
            <button className="menu-btn" type="button" id="menu" aria-expanded="false" aria-controls="mnav" aria-label="Open menu">
              <Glyph name="menu" />
            </button>
          </div>
        </div>
      </header>
      <nav className="mnav" id="mnav" aria-label="Menu" hidden>
        {NAV.slice(1).map(([h, l]) => (
          <a key={h} href={h}>
            {l}
          </a>
        ))}
        <a href={resume.href} download={resume.downloadName}>
          Download resume
        </a>
        <a className="btn btn--red" href="#contact">
          Let’s talk
        </a>
      </nav>

      <main id="main">
        {/* ---------------- hero ---------------- */}
        <section className="hero gut" id="home">
          <canvas id="net" aria-hidden="true" />
          <div className="wrap hero__grid">
            <div>
              <h1 className="enter" style={{ ['--d' as string]: '.1s' }}>
                Hi, I’m <span className="red">Abdul Rehman</span>
              </h1>
              <p className="role enter" style={{ ['--d' as string]: '.2s' }} aria-label="Senior DevOps, DevSecOps and Cloud Engineer">
                <span id="typed" aria-hidden="true">
                  {ROLES[0]}
                </span>
                <span className="caret" aria-hidden="true" />
              </p>
              <p className="lead enter" style={{ ['--d' as string]: '.28s' }}>
                I build, secure and run production cloud platforms across AWS, Azure, Google Cloud, DigitalOcean, Hetzner and on-premises:
                Kubernetes, Terraform, GitOps, CI/CD, security scanning, monitoring and Linux, for AI, SaaS, Web3 and streaming products.
              </p>
              <div className="ctas enter" style={{ ['--d' as string]: '.36s' }}>
                <a className="btn btn--red magnet" href="#contact">
                  Contact me <Glyph name="arrow" />
                </a>
                <a className="btn btn--line" href={resume.href} download={resume.downloadName}>
                  <Glyph name="download" /> Download resume
                </a>
                <a className="btn btn--line" href="#work">
                  View my work
                </a>
              </div>
              <div className="socials enter" style={{ ['--d' as string]: '.42s' }}>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Glyph name="linkedin" />
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Glyph name="github" />
                </a>
                <a href={profile.medium} target="_blank" rel="noopener noreferrer" aria-label="Medium articles">
                  <Glyph name="pen" />
                </a>
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <Glyph name="whatsapp" />
                </a>
                <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
                  <Glyph name="mail" />
                </a>
              </div>
              <div className="stats enter" style={{ ['--d' as string]: '.48s' }}>
                <div>
                  <b>
                    <span data-count={yearsInProduction}>{yearsInProduction}</span>
                    <em>+</em>
                  </b>
                  <span>Years in production</span>
                </div>
                <div>
                  <b>
                    <span data-count={companies}>{companies}</span>
                  </b>
                  <span>Companies</span>
                </div>
                <div>
                  <b>
                    <span data-count={profile.cloudPlatforms.length}>{profile.cloudPlatforms.length}</span>
                    <em>+</em>
                  </b>
                  <span>Cloud platforms</span>
                </div>
                <div>
                  <b>
                    <span data-count={toolsRounded}>{toolsRounded}</span>
                    <em>+</em>
                  </b>
                  <span>Tools in production</span>
                </div>
              </div>
            </div>
            <div className="side enter" style={{ ['--d' as string]: '.2s' }}>
              <div className="orbit" id="orb">
                <div className="glow" />
                <div className="ring" />
                <div className="ring in" />
                <div className="spin2" aria-hidden="true">
                  {ORBIT_INNER.map((t, n) => (
                    <span key={t} style={{ ['--a' as string]: `${n * 60 + 30}deg` }}>
                      <b title={t}>
                        <ToolIcon name={t} />
                      </b>
                    </span>
                  ))}
                </div>
                <div className="spin" aria-hidden="true">
                  {ORBIT.map((t, n) => (
                    <span key={t} style={{ ['--a' as string]: `${n * 45}deg` }}>
                      <b>
                        <ToolIcon name={t} area={t === 'Azure AKS' ? 'cloud' : undefined} />
                        {t}
                      </b>
                    </span>
                  ))}
                </div>
                <div className="photo">
                  <Image src="/profile.png" alt="Abdul Rehman" width={400} height={400} priority />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="belt" aria-label="Technologies I work with">
          {[beltA, beltB].map((row, r) => (
            <div key={r} className={`row${r ? ' rev' : ''}`}>
              {[...row, ...row].map((t, i) => (
                <Chip key={`${t}-${i}`} name={t} hidden={i >= row.length} />
              ))}
            </div>
          ))}
        </div>

        {/* ---------------- about ---------------- */}
        <section className="sec light gut" id="about">
          <div className="wrap">
            <p className="kicker" data-rv>
              About me
            </p>
            <Words text="Production-grade cloud platforms, engineered for reliability, scale and security." />
            <div className="about">
              <div className="about__txt" data-rv>
                <p>
                  I am a Senior DevOps and DevSecOps Engineer with {yearsInProduction}+ years of hands-on production experience, from Linux
                  systems administration to building, securing and running Kubernetes platforms on <strong>AWS, Microsoft Azure and Google Cloud</strong>.
                </p>
                <p>
                  I work across the whole platform: cloud infrastructure, Kubernetes, infrastructure as code, GitOps delivery, CI/CD and security
                  scanning, identity and network security, monitoring and logging, Linux and automation, and incident response with root-cause
                  fixes and runbooks.
                </p>
                <div className="facts">
                  <div className="fact">
                    <small>Currently</small>
                    <b>{experienceRoles[0].title}, {experienceRoles[0].company}</b>
                  </div>
                  <div className="fact">
                    <small>Clouds</small>
                    <b>AWS · Azure · GCP · DigitalOcean · Hetzner · On-prem</b>
                  </div>
                  <div className="fact">
                    <small>Workloads</small>
                    <b>AI/GPU, SaaS, Web3, streaming, enterprise</b>
                  </div>
                  <div className="fact">
                    <small>Languages</small>
                    <b>Python, Bash, Go, Groovy, PowerShell, HCL</b>
                  </div>
                </div>
              </div>
              <aside className="principles spot" data-rv style={{ ['--i' as string]: 1 }}>
                <h3>Operating principles</h3>
                <ol>
                  {PRINCIPLES.map((p, n) => (
                    <li key={p.title}>
                      <span>{pad(n + 1)}</span>
                      <div>
                        <b>{p.title}</b>
                        {p.text}
                      </div>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
            <div className="does">
              {DOES.map((d, n) => (
                <article key={d.title} className="do spot tilt" data-rv style={{ ['--i' as string]: n % 3 }}>
                  <div className="ic">
                    <Glyph name={d.icon} />
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- process ---------------- */}
        <section className="sec gut" id="process">
          <div className="wrap">
            <p className="kicker" data-rv>
              How I deliver
            </p>
            <Words text="From commit to production, secured at every step." />
            <p className="sub" data-rv>
              The delivery path I build and run for teams. Every change passes through the same stages, with the tools I use at each one.
            </p>
            <div className="flow">
              <div className="flow__line" aria-hidden="true">
                <i />
                <b />
              </div>
              {STAGES.map((s, n) => (
                <div key={s.title} className="stage" data-rv style={{ ['--n' as string]: n, ['--i' as string]: n }}>
                  <span className="dot">
                    <Glyph name={s.icon} />
                  </span>
                  <small>Step {pad(n + 1)}</small>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="chips">
                    {s.tools.map((t, i) => (
                      <Chip key={t} name={t} i={i} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="domains" data-rv>
              <p className="dhead">
                <span>Industries I have built for</span>
                <span>Hover to pause</span>
              </p>
              <div className="dtrack">
                <div className="drow">
                  {[...DOMAINS, ...DOMAINS].map((d, i) => (
                    <article key={`${d.title}-${i}`} className="dcard" aria-hidden={i >= DOMAINS.length || undefined}>
                      <span className="ic">
                        <Glyph name={d.icon} />
                      </span>
                      <h3>{d.title}</h3>
                      <p>{d.text}</p>
                      <small>{d.where}</small>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- experience ---------------- */}
        <section className="sec light gut" id="experience">
          <div className="wrap">
            <p className="kicker" data-rv>
              Experience
            </p>
            <Words text={`${yearsInProduction}+ years across ${companies} companies.`} />
            <p className="sub" data-rv>
              From enterprise Linux administration to multi-cloud Kubernetes and DevSecOps.
            </p>
            <div className="tl stack" id="tl">
              <div className="line" aria-hidden="true">
                <i id="tlline" />
              </div>
              {experienceRoles.map((j, n) => (
                <div key={j.company} className={`job${j.end === null ? ' cur' : ''}`} data-rv style={{ ['--k' as string]: n }}>
                  <article className="card">
                    <div className="job__head">
                      <h3>{j.title}</h3>
                      <span className="co">{j.company}</span>
                      {j.end === null ? <span className="badge">Current</span> : null}
                      <span className="when">
                        {j.period} · {j.location}
                      </span>
                    </div>
                    <p className="sum">{j.summary}</p>
                    {j.points.length ? (
                      <ul>
                        {j.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}
                    {j.tech.length ? (
                      <div className="chips">
                        {j.tech.map((t, i) => (
                          <Chip key={t} name={t} i={i} />
                        ))}
                      </div>
                    ) : null}
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- stack ---------------- */}
        <section className="sec gut" id="stack">
          <div className="wrap">
            <p className="kicker" data-rv>
              Technical stack
            </p>
            <Words text="Every tool I have worked with in production." />
            <p className="sub" data-rv>
              Grouped the way a platform is built. Choose an area, or see everything.
            </p>
            <div className="filter" id="filter" role="group" aria-label="Filter by area">
              <button type="button" data-k="-1" aria-pressed="true">
                All<span>{totalTools}</span>
              </button>
              {skillGroups.map((g, k) => (
                <button key={g.title} type="button" data-k={k} aria-pressed="false">
                  {g.title}
                  <span>{g.items.length}</span>
                </button>
              ))}
            </div>
            <div className="cats">
              {skillGroups.map((g, k) => {
                const area = AREA_ICON[g.title];
                return (
                  <article key={g.title} className="cat spot" data-cat={k} data-rv style={{ ['--i' as string]: k % 2 }}>
                    <header>
                      <h3>
                        <i>
                          <Icon id={iconRef(g.title, area).id} />
                        </i>
                        {g.title}
                      </h3>
                      <span>{pad(g.items.length)} tools</span>
                    </header>
                    <p>{g.summary}</p>
                    <div className="chips">
                      {g.items.map((t, i) => (
                        <Chip key={t} name={t} area={LOGO[t] ? undefined : area} i={i} />
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="total">
              <span>
                {totalTools} tools across {skillGroups.length} areas
              </span>
              <span>Hover a tool to see its brand colour</span>
            </p>
          </div>
        </section>

        {/* ---------------- terminal ---------------- */}
        <section className="sec light gut" id="terminal">
          <div className="wrap">
            <Terminal
              data={{
                skills: skillGroups.map((g) => ({ title: g.title, items: g.items })),
                jobs: experienceRoles.map((j) => ({ period: j.period, title: j.title, company: j.company })),
                work: WORK.map((w) => ({ title: w.title, where: w.where })),
                stages: STAGES.map((s) => ({ title: s.title, tools: s.tools })),
                years: yearsInProduction,
                companies,
              }}
            />
          </div>
        </section>

        {/* ---------------- work ---------------- */}
        <section className="gut hwork" id="work">
          <div className="hpin" id="hpin">
            <div className="hsticky">
              <div className="wrap hwork__head">
                <div>
                  <p className="kicker" data-rv>
                    Work
                  </p>
                  <Words text="Systems I have built, secured and operated." />
                  <p className="sub" data-rv>
                    Across cloud, Kubernetes, delivery, security, observability and Linux, for every company I have worked with.
                  </p>
                </div>
                <div className="hctrl" data-rv>
                  <span id="hcount">
                    <b>01</b> / {pad(WORK.length)}
                  </span>
                  <div className="hbar">
                    <i id="hbar" />
                  </div>
                </div>
              </div>
              <div className="htrack" id="workgrid">
                {WORK.map((w, n) => (
                  <article key={w.title} className="proj spot tilt" data-rv style={{ ['--i' as string]: n % 3 }}>
                    <span className="num" aria-hidden="true">
                      {pad(n + 1)}
                    </span>
                    <div className="proj__top">
                      <span className="ic">
                        <Glyph name={w.icon} />
                      </span>
                      <small>{w.where}</small>
                    </div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                    <div className="chips">
                      {w.tools.map((t, i) => (
                        <Chip key={t} name={t} i={i} />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- contact ---------------- */}
        <section className="sec light gut" id="contact">
          <div className="wrap">
            <div className="contact">
              <div data-rv>
                <p className="kicker">Contact</p>
                <h2 className="h2">Let’s build reliable, secure platforms together.</h2>
                <p className="sub">Tell me about the team, the system and the timeline. I read every message and usually reply within one working day.</p>
                <div className="ways">
                  <div className="way">
                    <span className="ic">
                      <Glyph name="mail" />
                    </span>
                    <div>
                      <small>Email</small>
                      <b id="mail">{profile.email}</b>
                    </div>
                    <button className="copy" type="button" id="copy">
                      Copy
                    </button>
                  </div>
                  <a className="way" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                    <span className="ic">
                      <Glyph name="whatsapp" />
                    </span>
                    <div>
                      <small>WhatsApp</small>
                      <b>{profile.phoneDisplay}</b>
                    </div>
                  </a>
                  <a className="way" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <span className="ic">
                      <Glyph name="linkedin" />
                    </span>
                    <div>
                      <small>LinkedIn</small>
                      <b>in/abdulrehman-devops</b>
                    </div>
                  </a>
                  <a className="way" href={profile.github} target="_blank" rel="noopener noreferrer">
                    <span className="ic">
                      <Glyph name="github" />
                    </span>
                    <div>
                      <small>GitHub</small>
                      <b>Abdul-Rehman-DevOps</b>
                    </div>
                  </a>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="gut">
        <div className="wrap">
          <div>
            <b>Abdul Rehman</b>
            <br />
            Senior DevOps / DevSecOps / Cloud Engineer
          </div>
          <nav aria-label="Footer">
            {NAV.slice(1).map(([h, l]) => (
              <a key={h} href={h}>
                {l}
              </a>
            ))}
            <a href={resume.href} download={resume.downloadName}>
              Resume
            </a>
          </nav>
          <div>© {new Date().getFullYear()} Abdul Rehman</div>
        </div>
      </footer>
      <a className="wa" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Glyph name="whatsapp" />
      </a>

      <Interactions roles={ROLES} />
    </>
  );
}
