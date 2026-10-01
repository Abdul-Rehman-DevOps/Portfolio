'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { portfolioProjects } from '@/data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-container section-rule scroll-mt-20"
      aria-labelledby="projects-heading"
    >
      <Reveal>
        <SectionHeader
          id="projects-heading"
          eyebrow="Platform work"
          title="Production systems I have engineered and operated."
          lead="Workstreams drawn from role experience — multi-cloud Kubernetes, DevSecOps pipelines, AI/GPU platforms, blockchain RPC infrastructure, and on-premises clusters."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {portfolioProjects.map((project, i) => (
          <Reveal key={project.title} delay={i * 45}>
            <article className="card-surface h-full p-5 sm:p-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-red-500">
                {project.context}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-heading">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-subtle">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-zinc-400"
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
