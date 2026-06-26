'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const pillars = [
  {
    title: 'Release Engineering',
    detail:
      'Pipelines with tests, scans, artifact promotion, rollback strategy, and GitOps so deployments are repeatable instead of heroic.',
  },
  {
    title: 'Runtime Reliability',
    detail:
      'Kubernetes, ingress, autoscaling, resource limits, health checks, dashboards, and alerts designed around real failure modes.',
  },
  {
    title: 'Security Baseline',
    detail:
      'IAM, RBAC, secret handling, network boundaries, vulnerability scanning, and least-privilege defaults across cloud and cluster layers.',
  },
  {
    title: 'Cost & Scale Control',
    detail:
      'Capacity planning, right-sizing, node pools, workload isolation, and automation that keeps platforms fast without waste.',
  },
];

export default function OperatingModel() {
  return (
    <section id="operating-model" className="section-container section-rule scroll-mt-20" aria-labelledby="model-heading">
      <Reveal>
        <SectionHeader
          id="model-heading"
          eyebrow="Operating model"
          title="How I turn infrastructure into an advantage."
          lead="The strongest DevOps work is not only deploying apps. It is designing the operating system around how teams ship, secure, observe, and recover."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.title} delay={index * 50}>
            <article className="card-surface h-full p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-mono text-white shadow-[0_0_24px_rgba(220,38,38,0.32)]">
                  0{index + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-heading">{pillar.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-subtle">{pillar.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
