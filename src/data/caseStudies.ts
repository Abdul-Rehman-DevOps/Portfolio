import type { DiagramKind } from '@/data/projects';

/**
 * Case studies for /work. Every statement here comes from the resume (src/data/experience.ts);
 * nothing is invented. Keep it that way when editing.
 */
export type CaseStudy = {
  slug: string;
  diagram: DiagramKind;
  index: string;
  title: string;
  tagline: string;
  company: string;
  role: string;
  period: string;
  scope: string;
  context: string;
  challenge: string;
  work: { title: string; body: string }[];
  outcomes: { value: string; label: string }[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'multi-cloud-kubernetes',
    diagram: 'multicloud',
    index: '01',
    title: 'Multi-cloud Kubernetes, run from Git',
    tagline: 'Production Kubernetes on EKS, AKS and GKE, delivered from Git and autoscaled on real traffic.',
    company: 'Funavry Technologies',
    role: 'Senior DevOps / DevSecOps Engineer',
    period: '2026',
    scope: 'AWS · Azure · GCP',
    context:
      'The product line spanned cloud-native services, AI workloads and Web3 systems, running across Amazon Web Services, Microsoft Azure and Google Cloud.',
    challenge:
      'Three clouds meant three ways of doing networking, identity and node management. The goal was one consistent, secure platform where every environment matched Git and compute cost followed demand instead of peak capacity.',
    work: [
      {
        title: 'A standard cluster blueprint',
        body: 'Architected and ran 3 to 5 production clusters across EKS, AKS and GKE with a shared design for VPC/VNet layout, IAM boundaries, node pools and workload isolation.',
      },
      {
        title: 'Terraform for every environment',
        body: 'Provisioned every environment from Terraform modules with remote state, scanned by Checkov before apply.',
      },
      {
        title: 'GitOps across all three clouds',
        body: 'Delivered every environment through ArgoCD and FluxCD, with automated sync and drift detection keeping clusters identical to Git.',
      },
      {
        title: 'Autoscaling on real demand',
        body: 'Built request-driven autoscaling with KEDA on Istio and Prometheus metrics, and Karpenter node provisioning on Spot and right-sized instances.',
      },
      {
        title: 'Root cause, not workaround',
        body: 'Traced failed scale-outs to a conflicting HPA and an Istio sidecar metric bypass, and restored reliable scaling for production frontends.',
      },
    ],
    outcomes: [
      { value: '~50%', label: 'lower compute cost' },
      { value: '3–5', label: 'production clusters' },
      { value: '1', label: 'GitOps workflow for EKS, AKS and GKE' },
    ],
    stack: ['Amazon EKS', 'Azure AKS', 'Google GKE', 'Terraform', 'Checkov', 'ArgoCD', 'FluxCD', 'KEDA', 'Karpenter', 'Istio', 'Prometheus'],
  },
  {
    slug: 'devsecops-pipelines',
    diagram: 'pipeline',
    index: '02',
    title: 'Security that blocks the build, not the team',
    tagline: 'Shift-left pipelines where a critical finding stops a release before it ever reaches production.',
    company: 'Funavry Technologies · Forbmax',
    role: 'DevOps / DevSecOps Engineer',
    period: '2023 – 2026',
    scope: 'GitHub Actions · GitLab CI/CD · Jenkins',
    context:
      'Teams were shipping frequently across GitHub Actions, GitLab CI/CD and Jenkins. Security reviews happened late, when fixes cost the most.',
    challenge:
      'Move security into the pipeline itself: every change scanned for code flaws, vulnerable dependencies, risky images and leaked secrets, with clear pass or fail rules instead of manual review.',
    work: [
      {
        title: 'Security gates in CI/CD',
        body: 'Enforced SAST (Semgrep, SonarQube), DAST (OWASP ZAP), SCA and image scanning (Trivy) and secrets detection (Gitleaks) in GitHub Actions and GitLab CI/CD.',
      },
      {
        title: 'Fail fast on critical findings',
        body: 'Builds fail on critical findings before deployment, so vulnerable code never reaches a cluster.',
      },
      {
        title: 'Pipeline as code on Jenkins',
        body: 'Engineered end-to-end Jenkins pipelines gated by SonarQube, OWASP Dependency-Check and Trivy before every deployment.',
      },
      {
        title: 'Hardened runtime and edge',
        body: 'Kubernetes RBAC, network policies, Istio mTLS, centralized secrets management, and Cloudflare WAF, rate limiting and Turnstile at the edge.',
      },
    ],
    outcomes: [
      { value: '5', label: 'security gates per change' },
      { value: 'Fail', label: 'the build on any critical finding' },
      { value: '3', label: 'CI platforms covered' },
    ],
    stack: ['Semgrep', 'SonarQube', 'OWASP ZAP', 'Trivy', 'Gitleaks', 'OWASP Dependency-Check', 'GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'Cloudflare WAF'],
  },
  {
    slug: 'ai-gpu-infrastructure',
    diagram: 'gpu',
    index: '03',
    title: 'Infrastructure for AI in production',
    tagline: 'Python and React AI applications, including GPU inference, packaged and promoted from dev to production.',
    company: 'IKONIC',
    role: 'DevOps Engineer',
    period: '2025 – 2026',
    scope: 'AWS · GCP · DigitalOcean',
    context:
      'AI products built in Python and React needed to run reliably in production, including GPU-enabled inference workloads, across AWS, Google Cloud and DigitalOcean.',
    challenge:
      'Size GPU and container workloads for both performance and cost, and give developers a repeatable path from a commit to production.',
    work: [
      {
        title: 'Production across three providers',
        body: 'Provisioned and operated AWS EKS and Google GKE clusters plus DigitalOcean container workloads: compute, networking, load balancing, ingress and service exposure.',
      },
      {
        title: 'GPU inference, sized right',
        body: 'Deployed Python/React AI applications, including GPU-enabled inference workloads, in containerized environments sized for performance and cost.',
      },
      {
        title: 'Promotion pipelines',
        body: 'Built GitHub Actions CI/CD with dev, staging and production promotion and vulnerability scanning in the pipeline.',
      },
      {
        title: 'Lean, multi-registry images',
        body: 'Packaged services as Docker multi-stage builds published to AWS ECR, Google Artifact Registry and Docker Hub.',
      },
    ],
    outcomes: [
      { value: '3', label: 'cloud providers in production' },
      { value: '3', label: 'promotion stages, dev to prod' },
      { value: 'GPU', label: 'inference in containers' },
    ],
    stack: ['AWS EKS', 'Google GKE', 'DigitalOcean', 'Docker', 'GitHub Actions', 'AWS ECR', 'Artifact Registry', 'Docker Hub'],
  },
  {
    slug: 'blockchain-rpc',
    diagram: 'nodes',
    index: '04',
    title: 'Highly available blockchain RPC',
    tagline: 'Multi-node blockchain infrastructure behind load-balanced RPC endpoints across cloud and hybrid nodes.',
    company: 'Funavry Technologies',
    role: 'Senior DevOps / DevSecOps Engineer',
    period: '2026',
    scope: 'Cloud and hybrid nodes',
    context: 'Web3 products depend on RPC endpoints that are always reachable. A single node is a single point of failure.',
    challenge: 'Keep RPC available while individual nodes restart, resync or fail, across both cloud and hybrid infrastructure.',
    work: [
      {
        title: 'Multi-node by design',
        body: 'Operated multi-node blockchain infrastructure spread across cloud and hybrid nodes.',
      },
      {
        title: 'Load-balanced RPC',
        body: 'Put load-balanced RPC endpoints in front of the nodes so traffic keeps flowing when one node is unavailable.',
      },
      {
        title: 'Locked down access',
        body: 'Applied IAM and RBAC boundaries and edge protection consistent with the rest of the platform.',
      },
    ],
    outcomes: [
      { value: 'Multi', label: 'node, no single point of failure' },
      { value: 'Hybrid', label: 'cloud plus own nodes' },
      { value: 'LB', label: 'RPC endpoints' },
    ],
    stack: ['Kubernetes', 'Load balancing', 'Multi-cloud', 'IAM / RBAC', 'RPC'],
  },
  {
    slug: 'streaming-platform',
    diagram: 'onprem',
    index: '05',
    title: 'A streaming platform across cloud and data center',
    tagline: '30+ microservices on Kubernetes, split between cloud and an on-premises data center, released through GitOps.',
    company: 'Forbmax',
    role: 'DevOps / DevSecOps Engineer',
    period: '2023 – 2025',
    scope: 'Cloud · on-premises',
    context: 'A media-streaming platform of more than 30 microservices ran partly in the cloud and partly in an on-premises data center.',
    challenge: 'Give one team safe, repeatable releases and clear visibility across very different environments.',
    work: [
      {
        title: 'Clusters in two worlds',
        body: 'Built and operated 3 to 4 Kubernetes clusters across cloud and the data center: lifecycle, scheduling, networking, persistent storage and access control.',
      },
      {
        title: 'GitOps for every service',
        body: 'Implemented ArgoCD for declarative, version-controlled releases and safe rollbacks across all 30+ services.',
      },
      {
        title: 'Ingress and certificates',
        body: 'Deployed with Docker and Helm behind NGINX and Traefik ingress with automated SSL/TLS certificate management.',
      },
      {
        title: 'Observability and automation',
        body: 'Set up Prometheus and Grafana monitoring and alerting, tuned resource requests and limits, and automated servers with Ansible and Bash.',
      },
    ],
    outcomes: [
      { value: '30+', label: 'microservices' },
      { value: '3–4', label: 'Kubernetes clusters' },
      { value: '1', label: 'GitOps workflow, cloud and on-prem' },
    ],
    stack: ['Kubernetes', 'Helm', 'ArgoCD', 'Jenkins', 'NGINX', 'Traefik', 'Prometheus', 'Grafana', 'Ansible'],
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
