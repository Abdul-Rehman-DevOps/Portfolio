'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const signals = [
  {
    metric: 'Delivery confidence',
    detail: 'Clean pipelines with quality gates, image scanning, dependency checks, artifact promotion, and GitOps-controlled releases.',
  },
  {
    metric: 'Platform ownership',
    detail: 'Kubernetes operations, ingress, autoscaling, resource limits, RBAC, service health, and production-grade visibility.',
  },
  {
    metric: 'Security by design',
    detail: 'IAM, network boundaries, secrets, scanning, access control, and least-privilege defaults baked into the platform.',
  },
  {
    metric: 'High-trust workloads',
    detail: 'AI, Web3, APIs, client infrastructure, and data-heavy systems where drift, downtime, and weak recovery are expensive.',
  },
];

const outcomes = [
  'Faster releases without fragile manual steps',
  'Cleaner rollback, audit, and promotion paths',
  'Stronger security across cloud, cluster, and pipeline layers',
  'Sharper incident visibility and calmer platform ownership',
];

export default function Rating() {
  return (
    <section id="proof" className="section-container section-rule scroll-mt-20" aria-labelledby="proof-heading">
      <Reveal>
        <SectionHeader
          id="proof-heading"
          eyebrow="Proof"
          title="What makes the work valuable."
          lead="Strong DevOps work is not only tools. It is judgment, operating discipline, security awareness, and the ability to keep systems reliable when pressure is real."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal delay={40}>
          <div className="card-surface h-full p-6 sm:p-7">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle">Operational outcomes</p>
            <ul className="mt-5 space-y-4">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex items-center gap-3 text-sm font-medium text-heading">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-mono text-white shadow-[0_0_18px_rgba(220,38,38,0.35)]">
                    +
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {signals.map((signal, i) => (
            <Reveal key={signal.metric} delay={80 + i * 45}>
              <article className="card-surface h-full p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-heading">{signal.metric}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{signal.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
