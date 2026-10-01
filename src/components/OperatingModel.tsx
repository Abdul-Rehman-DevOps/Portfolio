'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const pillars = [
  {
    title: 'Release Engineering',
    detail:
      'CI/CD with tests, SAST/DAST, image and dependency scanning, artifact promotion, and GitOps so deployments stay declarative and rollback-ready.',
  },
  {
    title: 'Runtime Reliability',
    detail:
      'Kubernetes platforms with ingress, Karpenter/KEDA autoscaling, resource limits, health checks, Prometheus/Grafana, and alerts tied to real failure modes.',
  },
  {
    title: 'Security Baseline',
    detail:
      'IAM/RBAC, secrets management, private networking, network policies, IaC scanning, and least-privilege defaults across cloud accounts and clusters.',
  },
  {
    title: 'Capacity & Cost Control',
    detail:
      'Node provisioning, workload isolation, right-sizing, and automation that keeps platforms scalable without uncontrolled spend.',
  },
];

export default function OperatingModel() {
  return (
    <section id="operating-model" className="section-container section-rule scroll-mt-20" aria-labelledby="model-heading">
      <Reveal>
        <SectionHeader
          id="model-heading"
          eyebrow="Operating model"
          title="How platform engineering compounds delivery speed."
          lead="Strong DevOps work is not only deploying apps — it is designing how teams ship, secure, observe, and recover across cloud and Kubernetes platforms."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.title} delay={index * 50} variant={index % 2 === 0 ? 'left' : 'right'}>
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
