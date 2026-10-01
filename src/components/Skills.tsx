'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section-container section-rule scroll-mt-20" aria-labelledby="skills-heading">
      <Reveal>
        <SectionHeader
          id="skills-heading"
          eyebrow="Technical stack"
          title="Tools and platforms used in production engineering."
          lead="Multi-cloud, Kubernetes, GitOps, CI/CD security gates, Infrastructure as Code, observability, and systems administration — organized the way they show up in real delivery work."
          className="mb-8 sm:mb-10"
        />
      </Reveal>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((capability, i) => (
          <Reveal key={capability.title} delay={i * 35}>
            <article className="h-full card-surface p-5 sm:p-6">
              <h3 className="font-display text-lg font-black text-heading">{capability.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{capability.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {capability.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-red-500/20 bg-red-950/20 px-3 py-1.5 text-xs font-mono text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
