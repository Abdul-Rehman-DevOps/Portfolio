'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const principles = [
  'Treat infrastructure as a product with users, standards, ownership, and measurable reliability.',
  'Make security part of the default path through pipelines, cloud accounts, clusters, and access control.',
  'Design for recovery before failure happens: rollback, observability, runbooks, and small blast radius.',
];

export default function About() {
  return (
    <section id="about" className="section-container scroll-mt-20" aria-labelledby="about-heading">
      <Reveal>
        <SectionHeader
          id="about-heading"
          eyebrow="About"
          title="I build the backbone behind reliable digital products."
          lead="My work is where cloud, security, automation, Linux, Kubernetes, and release engineering come together to make production feel controlled."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="prose-custom space-y-4 text-[15px] sm:text-base">
          <Reveal delay={40}>
            <p>
              I work across DevSecOps, cloud engineering, Kubernetes, CI/CD, GitOps,
              observability, Linux systems, AI infrastructure, and automation. My strongest work is
              the platform layer behind fast-moving teams: the pipelines, clusters, IAM boundaries,
              dashboards, release flows, and runbooks that make production calmer.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p>
              At <strong>ChainGPT</strong> and <strong>Funavry</strong>, I support AI, Web3,
              and client-facing environments where reliability and security are not optional. I care
              about practical engineering: fewer manual steps, fewer unknowns during incidents,
              cleaner audits, stronger recovery paths, and systems that keep working when traffic or
              teams grow.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="card-surface p-5 sm:p-6">
            <h3 className="font-display text-lg font-semibold text-heading">How I approach work</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400">
              {principles.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
