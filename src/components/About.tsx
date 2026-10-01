'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const principles = [
  'Treat infrastructure as a product: clear ownership, measurable reliability, and standards teams can ship against.',
  'Bake security into the default path: pipelines, IAM, clusters, secrets, and network boundaries, not as a late gate.',
  'Design for recovery before failure: rollback paths, observability, runbooks, and a small blast radius.',
];

export default function About() {
  return (
    <section id="about" className="section-container scroll-mt-20" aria-labelledby="about-heading">
      <Reveal>
        <SectionHeader
          id="about-heading"
          eyebrow="About"
          title="Production-grade cloud platforms engineered for reliability, scale, and security."
          lead="Nearly 5 years across Linux administration, DevOps, cloud engineering, and DevSecOps. Building the pipelines, clusters, IAM boundaries, and runbooks that keep production controlled."
          className="mb-8 sm:mb-10"
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="prose-custom space-y-4 text-[15px] sm:text-base">
          <Reveal delay={40}>
            <p>
              I work across multi-cloud infrastructure (AWS, Azure, GCP), Kubernetes (EKS, AKS,
              on-prem), Terraform, GitOps (ArgoCD, FluxCD), CI/CD, observability, and shift-left
              security. The focus is the platform layer behind shipping teams: declarative
              deployments, security gates in the pipeline, least-privilege access, and operational
              visibility when incidents happen.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p>
              At <strong>Funavry Technologies</strong>, I architect production multi-cloud and
              Kubernetes platforms, GitOps delivery, Istio service mesh, and DevSecOps controls for
              cloud-native and Web3 workloads. Earlier roles at <strong>IKONIC</strong>,{' '}
              <strong>Forbmax</strong>, and <strong>Onyx Tech</strong> covered AI/GPU container
              platforms, Jenkins-based security pipelines, on-prem Kubernetes, and enterprise RHEL
              operations.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="card-surface p-5 sm:p-6">
            <h3 className="font-display text-lg font-semibold text-heading">Operating principles</h3>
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
