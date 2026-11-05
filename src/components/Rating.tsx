'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const signals = [
  {
    metric: 'Delivery confidence',
    detail:
      'Pipelines with quality gates, image scanning, dependency checks, secrets detection, and GitOps-controlled promotions across environments.',
  },
  {
    metric: 'Platform ownership',
    detail:
      'EKS/AKS/GKE operations, ingress, autoscaling, RBAC, service mesh visibility, and production-grade metrics and logs.',
  },
  {
    metric: 'Security by design',
    detail:
      'IAM, network boundaries, secrets management, shift-left scanning, and least-privilege defaults in cloud and cluster layers.',
  },
  {
    metric: 'High-stakes workloads',
    detail:
      'AI/GPU applications, Web3 node/RPC infrastructure, and multi-cloud systems where drift, downtime, and weak recovery are expensive.',
  },
];

const outcomes = [
  'Repeatable releases with security gates before production',
  'Declarative GitOps promotions and clearer rollback paths',
  'Hardened IAM, network, and cluster posture',
  'Faster incident triage through metrics, logs, and dashboards',
];

export default function Rating() {
  return (
    <section id="proof" className="section-container section-rule scroll-mt-20" aria-labelledby="proof-heading">
      <Reveal>
        <SectionHeader
          id="proof-heading"
          eyebrow="Outcomes"
          title="What production ownership looks like."
          lead="Effective platform work shows up as controlled releases, enforceable security baselines, observable runtimes, and infrastructure teams can operate under pressure."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal delay={40} variant="scale">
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
