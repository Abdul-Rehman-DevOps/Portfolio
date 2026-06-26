'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { experienceRoles } from '@/data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-container section-rule scroll-mt-20"
      aria-labelledby="experience-heading"
    >
      <Reveal>
        <SectionHeader
          id="experience-heading"
          eyebrow="Timeline"
          title="Experience"
          lead="A production-focused path from Linux systems administration to DevOps, cloud platforms, Kubernetes, AI infrastructure, Web3 workloads, and security-driven delivery."
          className="mb-10 sm:mb-12"
        />
      </Reveal>
      <ol className="space-y-5 sm:space-y-6 list-none m-0 p-0" aria-label="Work experience">
        {experienceRoles.map((role, i) => (
          <Reveal key={`${role.company}-${role.period}`} delay={i * 50}>
            <li>
              <article className="experience-card card-surface p-5 sm:p-6 md:p-7">
                <div className="mb-4 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-0">
                  <h3 className="text-base sm:text-[17px] font-semibold text-heading tracking-tight">
                    {role.title}
                  </h3>
                  <span className="text-brand dark:text-accent font-mono text-sm font-medium">
                    {role.company}
                  </span>
                  <span className="text-subtle text-xs sm:text-[13px] font-mono">
                    {role.period}
                    <span className="mx-1.5 text-zinc-700" aria-hidden>
                      /
                    </span>
                    {role.location}
                  </span>
                </div>
                <p className="text-subtle text-sm leading-relaxed mb-4 max-w-3xl">{role.description}</p>
                <ul className="grid gap-2.5 text-sm leading-relaxed text-zinc-400 md:grid-cols-2">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5 pl-0.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden />
                      <span className="min-w-0">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
